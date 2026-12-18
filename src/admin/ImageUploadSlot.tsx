import React, { useRef, useState } from 'react';
import { UploadSimple, SpinnerGap } from '@phosphor-icons/react';
import { resolveImgSrc } from '../cms/types';
import { adminUploadImage } from './adminApi';
import type { AdminUiCopy } from './adminI18n';

interface ImageUploadSlotProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  aspectClass?: string;
  ui: AdminUiCopy;
}

export const ImageUploadSlot: React.FC<ImageUploadSlotProps> = ({
  label,
  value,
  onChange,
  aspectClass = 'aspect-square',
  ui,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    const res = await adminUploadImage(file);
    setUploading(false);
    if (res.ok && res.media) {
      onChange(res.media.url);
    } else {
      setError(res.error || ui.gallery.uploadErr);
    }
  };

  return (
    <div className="border border-white/15 bg-zinc-950 p-3 flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-white/80">{label}</span>
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer inline-flex items-center gap-1.5 border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors disabled:opacity-50"
        >
          {uploading ? <SpinnerGap size={13} className="animate-spin" /> : <UploadSimple size={13} />}
          <span>{uploading ? ui.gallery.uploadingSingle : ui.gallery.change}</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      <div className={`w-full overflow-hidden bg-black ${aspectClass}`}>
        {value ? (
          <img src={resolveImgSrc(value)} alt={label} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-white/40">
            {ui.gallery.noImage}
          </div>
        )}
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ui.gallery.urlPlaceholder}
        className="w-full border border-white/15 bg-black px-2.5 py-1.5 text-xs text-white/85 focus:border-white focus:outline-none"
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
};
