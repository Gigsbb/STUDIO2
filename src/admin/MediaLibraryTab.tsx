import React, { useEffect, useRef, useState } from 'react';
import { UploadSimple, Trash, Copy, Check, SpinnerGap } from '@phosphor-icons/react';
import {
  adminListMedia,
  adminUploadImage,
  adminDeleteMedia,
  type UploadedMedia,
} from './adminApi';

export const MediaLibraryTab: React.FC = () => {
  const [items, setItems] = useState<UploadedMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    const list = await adminListMedia();
    setItems(list);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      await adminUploadImage(file);
    }
    setUploading(false);
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('ნამდვილად გსურთ ამ სურათის სამუდამოდ წაშლა სერვერიდან?')) return;
    const ok = await adminDeleteMedia(id);
    if (ok) setItems((prev) => prev.filter((m) => m.id !== id));
  };

  const copyUrl = (item: UploadedMedia) => {
    void navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div>
          <h2 className="text-lg font-bold uppercase tracking-wider text-white">
            ატვირთული ფოტოების ბიბლიოთეკა (Cloudflare KV)
          </h2>
          <p className="text-xs text-white/60">
            ყველა ატვირთული სურათი ავტომატურად კონვერტირდება სწრაფ WebP ფორმატში
          </p>
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer inline-flex items-center gap-2 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-zinc-200 disabled:opacity-50"
        >
          {uploading ? <SpinnerGap size={16} className="animate-spin" /> : <UploadSimple size={16} />}
          <span>{uploading ? 'იტვირთება...' : '+ ახალი სურათის ატვირთვა'}</span>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            void handleUpload(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {loading ? (
        <p className="py-12 text-center text-sm text-white/60">იტვირთება...</p>
      ) : items.length === 0 ? (
        <div className="border border-dashed border-white/20 py-14 text-center text-sm text-white/50">
          ჯერ ახალი სურათები არ აგიტვირთავთ. შეგიძლიათ ატვირთოთ აქედან ან პირდაპირ ნებისმიერი გალერეიდან.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <div key={item.id} className="border border-white/15 bg-zinc-950 p-2.5 flex flex-col gap-2">
              <div className="aspect-square overflow-hidden bg-black">
                <img src={item.url} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <p className="truncate text-xs text-white/80" title={item.name}>
                {item.name}
              </p>
              <p className="text-[11px] text-white/45">{Math.round(item.size / 1024)} KB</p>
              <div className="flex items-center justify-between gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => copyUrl(item)}
                  className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1 border border-white/20 py-1.5 text-[11px] text-white hover:bg-white hover:text-black transition-colors"
                >
                  {copiedId === item.id ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedId === item.id ? 'დაკოპირდა' : 'URL'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="cursor-pointer flex h-7 w-7 items-center justify-center border border-red-500/40 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                >
                  <Trash size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
