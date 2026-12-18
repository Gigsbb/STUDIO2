import { compressImageToWebP } from '../cms/imageCompressor';
import type { CmsData } from '../cms/types';

const TOKEN_KEY = 'studiopat_admin_token';

export interface UploadedMedia {
  id: string;
  url: string;
  name: string;
  contentType: string;
  size: number;
  uploadedAt: string;
}

export function getStoredToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
}

function authHeaders(): Record<string, string> {
  const token = getStoredToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function adminLogin(password: string): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
  if (!res.ok || !data.token) {
    return { ok: false, error: data.error || 'არასწორი პაროლი / Invalid password' };
  }
  setStoredToken(data.token);
  return { ok: true };
}

export async function adminVerifySession(): Promise<boolean> {
  const token = getStoredToken();
  if (!token) return false;
  try {
    const res = await fetch('/api/admin/verify', { headers: authHeaders() });
    if (!res.ok) {
      setStoredToken(null);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function adminSaveCms(cms: CmsData): Promise<{ ok: boolean; updatedAt?: string; error?: string }> {
  const res = await fetch('/api/admin/cms', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify(cms),
  });
  const data = (await res.json().catch(() => ({}))) as { updatedAt?: string; error?: string };
  if (!res.ok) return { ok: false, error: data.error || 'Save failed' };
  return { ok: true, updatedAt: data.updatedAt };
}

export async function adminUploadImage(file: File): Promise<{ ok: boolean; media?: UploadedMedia; error?: string }> {
  const compressed = await compressImageToWebP(file);
  const form = new FormData();
  form.append('file', compressed);
  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: form,
  });
  const data = (await res.json().catch(() => ({}))) as { media?: UploadedMedia; error?: string };
  if (!res.ok || !data.media) {
    return { ok: false, error: data.error || 'Upload failed' };
  }
  return { ok: true, media: data.media };
}

export async function adminListMedia(): Promise<UploadedMedia[]> {
  const res = await fetch('/api/admin/media', { headers: authHeaders() });
  if (!res.ok) return [];
  const data = (await res.json().catch(() => ({}))) as { items?: UploadedMedia[] };
  return data.items || [];
}

export async function adminDeleteMedia(id: string): Promise<boolean> {
  const res = await fetch(`/api/admin/media/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  return res.ok;
}

export async function adminRestoreBackup(): Promise<{ ok: boolean; data?: CmsData; updatedAt?: string; error?: string }> {
  const res = await fetch('/api/admin/restore-backup', {
    method: 'POST',
    headers: authHeaders(),
  });
  const json = (await res.json().catch(() => ({}))) as { data?: CmsData; updatedAt?: string; error?: string };
  if (!res.ok) return { ok: false, error: json.error || 'Restore failed' };
  return { ok: true, data: json.data, updatedAt: json.updatedAt };
}

export async function adminResetCms(): Promise<boolean> {
  const res = await fetch('/api/admin/reset', {
    method: 'POST',
    headers: authHeaders(),
  });
  return res.ok;
}

export async function adminChangePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch('/api/admin/password', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
  if (!res.ok) return { ok: false, error: data.error || 'Password change failed' };
  if (data.token) setStoredToken(data.token);
  return { ok: true };
}
