import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Trash,
  UploadSimple,
  SpinnerGap,
  ArrowsOutLineHorizontal,
  Square,
} from '@phosphor-icons/react';
import { resolveImgSrc, type CmsGalleryPhoto } from '../cms/types';
import type { Language } from '../i18n/translations';
import { adminUploadImage } from './adminApi';

interface GalleryManagerProps {
  title: string;
  photos: CmsGalleryPhoto[];
  onChange: (next: CmsGalleryPhoto[]) => void;
  allowWideToggle?: boolean;
  allowCaptions?: boolean;
  editLang?: Language;
}

export const GalleryManager: React.FC<GalleryManagerProps> = ({
  title,
  photos,
  onChange,
  allowWideToggle = true,
  allowCaptions = false,
  editLang = 'ka',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    const list = Array.from(files);
    setUploadingCount(list.length);

    const added: CmsGalleryPhoto[] = [];
    for (const f of list) {
      const res = await adminUploadImage(f);
      if (res.ok && res.media) {
        added.push({
          id: res.media.url,
          wide: false,
          caption: allowCaptions ? { pl: '', ka: '', en: '' } : undefined,
        });
      } else {
        setError(res.error || 'ზოგიერთი სურათი ვერ აიტვირთა');
      }
      setUploadingCount((c) => Math.max(0, c - 1));
    }

    if (added.length > 0) {
      onChange([...added, ...photos]);
    }
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= photos.length) return;
    const copy = [...photos];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const toggleWide = (idx: number) => {
    const copy = photos.map((p, i) => (i === idx ? { ...p, wide: !p.wide } : p));
    onChange(copy);
  };

  const remove = (idx: number) => {
    onChange(photos.filter((_, i) => i !== idx));
  };

  const updateCaption = (idx: number, value: string) => {
    const copy = photos.map((p, i) =>
      i === idx
        ? {
            ...p,
            caption: {
              pl: p.caption?.pl || '',
              ka: p.caption?.ka || '',
              en: p.caption?.en || '',
              [editLang]: value,
            },
          }
        : p
    );
    onChange(copy);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
        <div>
          <h3 className="text-base font-bold uppercase tracking-wider text-white">{title}</h3>
          <p className="text-xs text-white/60">
            სულ: {photos.length} ფოტო — გამოიყენეთ ← / → განლაგების შესაცვლელად
          </p>
        </div>

        <button
          type="button"
          disabled={uploadingCount > 0}
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer inline-flex items-center gap-2 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black hover:bg-zinc-200 transition-colors disabled:opacity-50"
        >
          {uploadingCount > 0 ? (
            <SpinnerGap size={16} className="animate-spin" />
          ) : (
            <UploadSimple size={16} weight="bold" />
          )}
          <span>
            {uploadingCount > 0
              ? `იტვირთება (${uploadingCount})...`
              : '+ ფოტოების დამატება'}
          </span>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            void handleUploadFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      {photos.length === 0 ? (
        <div className="border border-dashed border-white/20 py-12 text-center text-sm text-white/50">
          ფოტოები ჯერ არ არის დამატებული
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, idx) => (
            <div
              key={`${photo.id}-${idx}`}
              className={[
                'border border-white/15 bg-zinc-950 p-2.5 flex flex-col gap-2',
                photo.wide && allowWideToggle ? 'sm:col-span-2' : '',
              ].join(' ')}
            >
              <div className="relative overflow-hidden bg-black">
                <img
                  src={resolveImgSrc(photo.id)}
                  alt={`Photo ${idx + 1}`}
                  loading="lazy"
                  className={[
                    'w-full object-cover',
                    photo.wide && allowWideToggle ? 'aspect-[1120/660]' : 'aspect-[4/5]',
                  ].join(' ')}
                />
                <span className="absolute top-2 left-2 bg-black/80 px-2 py-0.5 text-[11px] font-bold text-white">
                  #{idx + 1}
                </span>
                {allowWideToggle && photo.wide && (
                  <span className="absolute top-2 right-2 bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-black">
                    2× Wide
                  </span>
                )}
              </div>

              {/* Action Controls: Reorder, Layout Size, Delete */}
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    title="მარცხნივ / წინ გადატანა"
                    className="cursor-pointer flex h-8 w-8 items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black disabled:opacity-30 transition-colors"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === photos.length - 1}
                    onClick={() => move(idx, 1)}
                    title="მარჯვნივ / უკან გადატანა"
                    className="cursor-pointer flex h-8 w-8 items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black disabled:opacity-30 transition-colors"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>

                {allowWideToggle && (
                  <button
                    type="button"
                    onClick={() => toggleWide(idx)}
                    title={photo.wide ? 'გახადე სტანდარტული (1×)' : 'გახადე განიერი (2×)'}
                    className={[
                      'cursor-pointer inline-flex h-8 items-center gap-1 border px-2 text-[11px] font-semibold uppercase transition-colors',
                      photo.wide
                        ? 'border-white bg-white text-black'
                        : 'border-white/20 text-white/80 hover:border-white hover:text-white',
                    ].join(' ')}
                  >
                    {photo.wide ? <ArrowsOutLineHorizontal size={14} /> : <Square size={14} />}
                    <span>{photo.wide ? '2×' : '1×'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => remove(idx)}
                  title="წაშლა"
                  className="cursor-pointer flex h-8 w-8 items-center justify-center border border-red-500/40 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                >
                  <Trash size={14} />
                </button>
              </div>

              {allowCaptions && (
                <input
                  type="text"
                  value={photo.caption?.[editLang] || ''}
                  onChange={(e) => updateCaption(idx, e.target.value)}
                  placeholder={`წარწერა (${editLang.toUpperCase()})...`}
                  className="w-full border border-white/15 bg-black px-2 py-1.5 text-xs text-white focus:border-white focus:outline-none"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
