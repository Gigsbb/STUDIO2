/// <reference path="../worker-configuration.d.ts" />

interface MediaMeta {
  id: string;
  url: string;
  name: string;
  contentType: string;
  size: number;
  uploadedAt: string;
}

interface AuthRecord {
  passwordHash: string;
  updatedAt: string;
}

const DEFAULT_ADMIN_PASSWORD = 'studiopat2026';
const DEFAULT_SIGNING_SECRET = 'studiopat-ge-cms-signing-key-2026';
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function jsonResponse(data: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hmacSign(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return toBase64Url(new Uint8Array(sig));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function getSigningSecret(env: Env): Promise<string> {
  const custom = (env as unknown as Record<string, string | undefined>).JWT_SECRET;
  return custom || DEFAULT_SIGNING_SECRET;
}

async function createToken(env: Env): Promise<string> {
  const payload = toBase64Url(
    new TextEncoder().encode(
      JSON.stringify({
        role: 'admin',
        iat: Date.now(),
        exp: Date.now() + TOKEN_TTL_MS,
      })
    )
  );
  const secret = await getSigningSecret(env);
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

async function verifyToken(request: Request, env: Env): Promise<boolean> {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payloadB64, sig] = parts;
  const secret = await getSigningSecret(env);
  const expectedSig = await hmacSign(payloadB64, secret);
  if (!timingSafeEqual(sig, expectedSig)) return false;

  try {
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64))) as {
      role?: string;
      exp?: number;
    };
    return payload.role === 'admin' && typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

async function verifyAdminPassword(password: string, env: Env): Promise<boolean> {
  const stored = await env.CMS_KV.get<AuthRecord>('admin_auth', 'json');
  const candidateHash = await sha256Hex(`studiopat::${password}`);
  if (stored?.passwordHash) {
    return timingSafeEqual(candidateHash, stored.passwordHash);
  }
  const envPass = (env as unknown as Record<string, string | undefined>).ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
  const expectedHash = await sha256Hex(`studiopat::${envPass}`);
  return timingSafeEqual(candidateHash, expectedHash);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      // 1. Public: Get CMS content
      if (pathname === '/api/cms' && request.method === 'GET') {
        const raw = await env.CMS_KV.get('cms_data', 'text');
        const updatedAt = await env.CMS_KV.get('cms_updated_at', 'text');
        return jsonResponse(
          {
            data: raw ? JSON.parse(raw) : null,
            updatedAt: updatedAt || null,
          },
          200,
          { 'Cache-Control': 'no-cache, max-age=0' }
        );
      }

      // 2. Public: Serve uploaded media from KV
      if (pathname.startsWith('/api/media/') && request.method === 'GET') {
        const id = pathname.slice('/api/media/'.length).replace(/[^a-zA-Z0-9_-]/g, '');
        if (!id) return jsonResponse({ error: 'Invalid media ID' }, 400);

        const result = await env.CMS_KV.getWithMetadata<{ contentType?: string }>(
          `media:${id}`,
          'arrayBuffer'
        );
        if (!result.value) {
          return jsonResponse({ error: 'Media not found' }, 404);
        }

        return new Response(result.value, {
          status: 200,
          headers: {
            'Content-Type': result.metadata?.contentType || 'image/webp',
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        });
      }

      // 3. Admin Login
      if (pathname === '/api/admin/login' && request.method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as { password?: string };
        const password = typeof body.password === 'string' ? body.password : '';
        if (!password) {
          return jsonResponse({ error: 'Password is required' }, 400);
        }

        const ok = await verifyAdminPassword(password, env);
        if (!ok) {
          return jsonResponse({ error: 'Invalid password' }, 401);
        }

        const token = await createToken(env);
        return jsonResponse({ ok: true, token });
      }

      // --- Authenticated Admin Routes ---
      if (pathname.startsWith('/api/admin/')) {
        const isAuthed = await verifyToken(request, env);
        if (!isAuthed) {
          return jsonResponse({ error: 'Unauthorized' }, 401);
        }

        // Verify session
        if (pathname === '/api/admin/verify' && request.method === 'GET') {
          return jsonResponse({ ok: true });
        }

        // Save CMS data (with automatic backup)
        if (pathname === '/api/admin/cms' && request.method === 'PUT') {
          const payload = await request.json();
          if (!payload || typeof payload !== 'object') {
            return jsonResponse({ error: 'Invalid CMS payload' }, 400);
          }

          const existing = await env.CMS_KV.get('cms_data', 'text');
          if (existing) {
            await env.CMS_KV.put('cms_backup', existing);
          }

          const now = new Date().toISOString();
          await env.CMS_KV.put('cms_data', JSON.stringify(payload));
          await env.CMS_KV.put('cms_updated_at', now);

          return jsonResponse({ ok: true, updatedAt: now });
        }

        // Restore previous backup
        if (pathname === '/api/admin/restore-backup' && request.method === 'POST') {
          const backup = await env.CMS_KV.get('cms_backup', 'text');
          if (!backup) {
            return jsonResponse({ error: 'No backup available' }, 404);
          }
          const now = new Date().toISOString();
          await env.CMS_KV.put('cms_data', backup);
          await env.CMS_KV.put('cms_updated_at', now);
          return jsonResponse({ ok: true, data: JSON.parse(backup), updatedAt: now });
        }

        // Reset CMS to factory defaults
        if (pathname === '/api/admin/reset' && request.method === 'POST') {
          const existing = await env.CMS_KV.get('cms_data', 'text');
          if (existing) {
            await env.CMS_KV.put('cms_backup', existing);
          }
          await env.CMS_KV.delete('cms_data');
          await env.CMS_KV.delete('cms_updated_at');
          return jsonResponse({ ok: true });
        }

        // List uploaded media
        if (pathname === '/api/admin/media' && request.method === 'GET') {
          const items = (await env.CMS_KV.get<MediaMeta[]>('media_index', 'json')) || [];
          return jsonResponse({ items });
        }

        // Upload image to KV
        if (pathname === '/api/admin/upload' && request.method === 'POST') {
          const formData = await request.formData();
          const file = formData.get('file');
          if (!(file instanceof File)) {
            return jsonResponse({ error: 'Missing file in form data' }, 400);
          }
          if (!file.type.startsWith('image/')) {
            return jsonResponse({ error: 'Only image files are allowed' }, 400);
          }
          if (file.size > 10 * 1024 * 1024) {
            return jsonResponse({ error: 'Image must be smaller than 10 MB' }, 400);
          }

          const id = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
          const buffer = await file.arrayBuffer();
          const meta: MediaMeta = {
            id,
            url: `/api/media/${id}`,
            name: file.name || `photo-${id}.webp`,
            contentType: file.type || 'image/webp',
            size: file.size,
            uploadedAt: new Date().toISOString(),
          };

          await env.CMS_KV.put(`media:${id}`, buffer, {
            metadata: { contentType: meta.contentType, name: meta.name },
          });

          const index = (await env.CMS_KV.get<MediaMeta[]>('media_index', 'json')) || [];
          index.unshift(meta);
          await env.CMS_KV.put('media_index', JSON.stringify(index));

          return jsonResponse({ ok: true, media: meta }, 201);
        }

        // Delete uploaded media
        if (pathname.startsWith('/api/admin/media/') && request.method === 'DELETE') {
          const id = pathname.slice('/api/admin/media/'.length).replace(/[^a-zA-Z0-9_-]/g, '');
          if (!id) return jsonResponse({ error: 'Invalid media ID' }, 400);

          await env.CMS_KV.delete(`media:${id}`);
          const index = (await env.CMS_KV.get<MediaMeta[]>('media_index', 'json')) || [];
          const next = index.filter((m) => m.id !== id);
          await env.CMS_KV.put('media_index', JSON.stringify(next));
          return jsonResponse({ ok: true });
        }

        // Change admin password
        if (pathname === '/api/admin/password' && request.method === 'PUT') {
          const body = (await request.json().catch(() => ({}))) as {
            currentPassword?: string;
            newPassword?: string;
          };
          if (!body.currentPassword || !body.newPassword) {
            return jsonResponse({ error: 'Current and new passwords are required' }, 400);
          }
          if (body.newPassword.length < 6) {
            return jsonResponse({ error: 'New password must be at least 6 characters' }, 400);
          }
          const valid = await verifyAdminPassword(body.currentPassword, env);
          if (!valid) {
            return jsonResponse({ error: 'Current password is incorrect' }, 401);
          }

          const passwordHash = await sha256Hex(`studiopat::${body.newPassword}`);
          await env.CMS_KV.put(
            'admin_auth',
            JSON.stringify({ passwordHash, updatedAt: new Date().toISOString() } satisfies AuthRecord)
          );
          const token = await createToken(env);
          return jsonResponse({ ok: true, token });
        }

        return jsonResponse({ error: 'Not found' }, 404);
      }

      return jsonResponse({ error: 'Not found' }, 404);
    } catch (err) {
      console.error(JSON.stringify({ level: 'error', pathname, message: String(err) }));
      return jsonResponse({ error: 'Internal server error' }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
