import React, { useState } from 'react';
import {
  Plus,
  Trash,
  Eye,
  EyeSlash,
  ArrowUp,
  ArrowDown,
  List,
  ArrowSquareOut,
} from '@phosphor-icons/react';
import type { CmsPost } from '../cms/types';
import type { Language } from '../i18n/translations';
import { ImageUploadSlot } from './ImageUploadSlot';
import { GalleryManager } from './GalleryManager';

interface PostsManagerProps {
  posts: CmsPost[];
  showPostsPageInMenu: boolean;
  onTogglePostsPageInMenu: (next: boolean) => void;
  onChange: (next: CmsPost[]) => void;
  editLang: Language;
}

export const PostsManager: React.FC<PostsManagerProps> = ({
  posts,
  showPostsPageInMenu,
  onTogglePostsPageInMenu,
  onChange,
  editLang,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(posts[0]?.id ?? null);
  const selected = posts.find((p) => p.id === selectedId) ?? posts[0] ?? null;

  const createPost = () => {
    const today = new Date().toISOString().slice(0, 10);
    const id = `post-${Date.now()}`;
    const slug = `page-${Date.now().toString(36)}`;
    const nextPost: CmsPost = {
      id,
      slug,
      date: today,
      published: true,
      showInMenu: true,
      coverImage: '',
      gallery: [],
      category: { pl: '', ka: '', en: '' },
      title: { pl: 'Nowa strona / post', ka: 'ახალი გვერდი / პოსტი', en: 'New page / post' },
      excerpt: { pl: '', ka: '', en: '' },
      body: { pl: '', ka: '', en: '' },
    };
    onChange([nextPost, ...posts]);
    setSelectedId(id);
  };

  const updateSelected = (updater: (post: CmsPost) => CmsPost) => {
    if (!selected) return;
    onChange(posts.map((p) => (p.id === selected.id ? updater(p) : p)));
  };

  const removePost = (id: string) => {
    const filtered = posts.filter((p) => p.id !== id);
    onChange(filtered);
    if (selectedId === id) {
      setSelectedId(filtered[0]?.id ?? null);
    }
  };

  const movePost = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= posts.length) return;
    const copy = [...posts];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  return (
    <div className="space-y-5">
      {/* Info bar + optional /posts page toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-white/15 bg-zinc-950 p-4">
        <div className="space-y-0.5">
          <p className="text-xs font-bold uppercase tracking-wider text-white">
            საკუთარი გვერდები და პოსტები
          </p>
          <p className="text-xs text-white/60">
            აქ შეგიძლიათ თავად დაამატოთ ნებისმიერი ახალი გვერდი ან პოსტი (მაგ. `/p/my-page`) და აირჩიოთ, გამოჩნდეს თუ არა მენიუში.
          </p>
        </div>

        <label className="cursor-pointer inline-flex items-center gap-2.5 text-xs text-white/85">
          <input
            type="checkbox"
            checked={showPostsPageInMenu}
            onChange={(e) => onTogglePostsPageInMenu(e.target.checked)}
            className="h-4 w-4 accent-white"
          />
          <span>„პოსტები“ (/posts) საერთო გვერდის ჩვენება მენიუში</span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: List */}
        <div className="lg:col-span-4 space-y-3">
          <button
            type="button"
            onClick={createPost}
            className="cursor-pointer w-full inline-flex items-center justify-center gap-2 bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-zinc-200 transition-colors"
          >
            <Plus size={16} weight="bold" />
            <span>ახალი გვერდის / პოსტის დამატება</span>
          </button>

          {posts.length === 0 ? (
            <div className="border border-dashed border-white/20 p-6 text-center text-xs text-white/50">
              ჯერ დამატებითი გვერდი ან პოსტი არ გაქვთ შექმნილი — საიტზე მხოლოდ ორიგინალი გვერდები ჩანს.
            </div>
          ) : (
            <div className="space-y-2">
              {posts.map((post, idx) => {
                const active = selected?.id === post.id;
                return (
                  <div
                    key={post.id}
                    className={[
                      'border p-3 transition-colors',
                      active
                        ? 'border-white bg-zinc-900'
                        : 'border-white/15 bg-zinc-950 hover:border-white/40',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(post.id)}
                      className="cursor-pointer w-full text-left"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider">
                        <span className={post.published ? 'text-[#25D366]' : 'text-amber-400'}>
                          {post.published ? '● აქტიური' : '○ დამალული'}
                        </span>
                        <span className="text-white/50">/p/{post.slug || post.id}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-white line-clamp-2">
                        {post.title[editLang] || post.title.ka || post.title.pl || 'უსათაურო'}
                      </p>
                    </button>

                    <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => movePost(idx, -1)}
                          className="cursor-pointer flex h-7 w-7 items-center justify-center border border-white/15 text-white hover:bg-white hover:text-black disabled:opacity-30"
                        >
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === posts.length - 1}
                          onClick={() => movePost(idx, 1)}
                          className="cursor-pointer flex h-7 w-7 items-center justify-center border border-white/15 text-white hover:bg-white hover:text-black disabled:opacity-30"
                        >
                          <ArrowDown size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePost(post.id)}
                        className="cursor-pointer inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                      >
                        <Trash size={14} />
                        <span>წაშლა</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Editor */}
        <div className="lg:col-span-8">
          {!selected ? (
            <div className="border border-dashed border-white/20 p-12 text-center text-sm text-white/50">
              დააჭირეთ „ახალი გვერდის / პოსტის დამატება“ ახალი გვერდის ან პოსტის შესაქმნელად.
            </div>
          ) : (
            <div className="border border-white/15 bg-zinc-950 p-5 sm:p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateSelected((p) => ({ ...p, published: !p.published }))}
                    className={[
                      'cursor-pointer inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors',
                      selected.published
                        ? 'border-[#25D366] bg-[#25D366]/15 text-[#25D366]'
                        : 'border-amber-400/50 bg-amber-400/10 text-amber-300',
                    ].join(' ')}
                  >
                    {selected.published ? <Eye size={15} /> : <EyeSlash size={15} />}
                    <span>{selected.published ? 'გამოქვეყნებულია' : 'დამალულია'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSelected((p) => ({ ...p, showInMenu: !p.showInMenu }))}
                    className={[
                      'cursor-pointer inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors',
                      selected.showInMenu
                        ? 'border-white bg-white text-black'
                        : 'border-white/25 text-white/75 hover:border-white',
                    ].join(' ')}
                  >
                    <List size={15} />
                    <span>{selected.showInMenu ? 'მენიუში ჩანს' : 'მენიუში დამალულია'}</span>
                  </button>

                  <input
                    type="date"
                    value={selected.date}
                    onChange={(e) => updateSelected((p) => ({ ...p, date: e.target.value }))}
                    className="border border-white/20 bg-black px-2.5 py-1.5 text-xs text-white [color-scheme:dark]"
                  />
                </div>

                <a
                  href={`/p/${selected.slug || selected.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white"
                >
                  <span>/p/{selected.slug || selected.id}</span>
                  <ArrowSquareOut size={14} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-white/75">
                    ბმული (URL slug)
                  </label>
                  <input
                    type="text"
                    value={selected.slug || ''}
                    onChange={(e) =>
                      updateSelected((p) => ({
                        ...p,
                        slug: e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9-]/g, '-')
                          .replace(/-+/g, '-'),
                      }))
                    }
                    placeholder="my-page"
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-white/75">
                    კატეგორია ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={selected.category[editLang]}
                    onChange={(e) =>
                      updateSelected((p) => ({
                        ...p,
                        category: { ...p.category, [editLang]: e.target.value },
                      }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-white/75">
                    სათაური ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={selected.title[editLang]}
                    onChange={(e) =>
                      updateSelected((p) => ({
                        ...p,
                        title: { ...p.title, [editLang]: e.target.value },
                      }))
                    }
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-white/75">
                  მოკლე აღწერა ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={2}
                  value={selected.excerpt[editLang]}
                  onChange={(e) =>
                    updateSelected((p) => ({
                      ...p,
                      excerpt: { ...p.excerpt, [editLang]: e.target.value },
                    }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-white/75">
                  გვერდის / პოსტის ტექსტი ({editLang.toUpperCase()})
                </label>
                <textarea
                  rows={6}
                  value={selected.body[editLang]}
                  onChange={(e) =>
                    updateSelected((p) => ({
                      ...p,
                      body: { ...p.body, [editLang]: e.target.value },
                    }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none leading-relaxed"
                />
              </div>

              <div className="max-w-sm">
                <ImageUploadSlot
                  label="მთავარი ფოტო (Cover)"
                  value={selected.coverImage}
                  aspectClass="aspect-[16/10]"
                  onChange={(url) => updateSelected((p) => ({ ...p, coverImage: url }))}
                />
              </div>

              <GalleryManager
                title="გვერდის / პოსტის ფოტოგალერეა"
                photos={(selected.gallery || []).map((id) => ({ id }))}
                allowWideToggle={false}
                onChange={(next) =>
                  updateSelected((p) => ({ ...p, gallery: next.map((item) => item.id) }))
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
