import React, { useState } from 'react';
import { Plus, Trash, ArrowUp, ArrowDown } from '@phosphor-icons/react';
import type { CmsCampaign } from '../cms/types';
import type { Language } from '../i18n/translations';
import { ImageUploadSlot } from './ImageUploadSlot';
import { GalleryManager } from './GalleryManager';
import type { AdminUiCopy } from './adminI18n';

interface CampaignsManagerProps {
  campaigns: CmsCampaign[];
  onChange: (next: CmsCampaign[]) => void;
  editLang: Language;
  ui: AdminUiCopy;
}

export const CampaignsManager: React.FC<CampaignsManagerProps> = ({
  campaigns,
  onChange,
  editLang,
  ui,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(campaigns[0]?.slug || '');
  const selected = campaigns.find((c) => c.slug === selectedSlug) ?? campaigns[0] ?? null;

  const createCampaign = () => {
    const slug = `campaign-${Date.now().toString(36)}`;
    const next: CmsCampaign = {
      slug,
      cover: '',
      website: '',
      title: { pl: 'Nowa kampania', ka: 'ახალი კამპანია', en: 'New Campaign' },
      typeLabel: { pl: 'kampania', ka: 'კამპანია', en: 'campaign' },
      description: { pl: '', ka: '', en: '' },
      photos: [],
    };
    onChange([next, ...campaigns]);
    setSelectedSlug(slug);
  };

  const updateSelected = (updater: (c: CmsCampaign) => CmsCampaign) => {
    if (!selected) return;
    onChange(campaigns.map((c) => (c.slug === selected.slug ? updater(c) : c)));
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= campaigns.length) return;
    const copy = [...campaigns];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const remove = (slug: string) => {
    const filtered = campaigns.filter((c) => c.slug !== slug);
    onChange(filtered);
    if (selectedSlug === slug) setSelectedSlug(filtered[0]?.slug || '');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 space-y-3">
        <button
          type="button"
          onClick={createCampaign}
          className="cursor-pointer w-full inline-flex items-center justify-center gap-2 bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-zinc-200 transition-colors"
        >
          <Plus size={16} weight="bold" />
          <span>{ui.campaigns.addBtn}</span>
        </button>

        <div className="space-y-2">
          {campaigns.map((camp, idx) => {
            const active = selected?.slug === camp.slug;
            return (
              <div
                key={camp.slug}
                className={[
                  'border p-3 transition-colors',
                  active ? 'border-white bg-zinc-900' : 'border-white/15 bg-zinc-950 hover:border-white/40',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => setSelectedSlug(camp.slug)}
                  className="cursor-pointer w-full text-left"
                >
                  <p className="text-sm font-semibold text-white">
                    {camp.title[editLang] || camp.title.pl}
                  </p>
                  <p className="text-xs text-white/55">
                    {camp.typeLabel[editLang]} · {ui.campaigns.photosCount(camp.photos.length)}
                  </p>
                </button>
                <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => move(idx, -1)}
                      className="cursor-pointer flex h-7 w-7 items-center justify-center border border-white/15 text-white hover:bg-white hover:text-black disabled:opacity-30"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === campaigns.length - 1}
                      onClick={() => move(idx, 1)}
                      className="cursor-pointer flex h-7 w-7 items-center justify-center border border-white/15 text-white hover:bg-white hover:text-black disabled:opacity-30"
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(camp.slug)}
                    className="cursor-pointer inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                  >
                    <Trash size={14} />
                    <span>{ui.campaigns.delete}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8">
        {selected && (
          <div className="border border-white/15 bg-zinc-950 p-5 sm:p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-white/75">
                  {ui.campaigns.nameLabel} ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={selected.title[editLang]}
                  onChange={(e) =>
                    updateSelected((c) => ({
                      ...c,
                      title: { ...c.title, [editLang]: e.target.value },
                    }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-white/75">
                  {ui.campaigns.typeLabel} ({editLang.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={selected.typeLabel[editLang]}
                  onChange={(e) =>
                    updateSelected((c) => ({
                      ...c,
                      typeLabel: { ...c.typeLabel, [editLang]: e.target.value },
                    }))
                  }
                  className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-white/75">
                {ui.campaigns.websiteLabel}
              </label>
              <input
                type="url"
                value={selected.website || ''}
                onChange={(e) => updateSelected((c) => ({ ...c, website: e.target.value }))}
                placeholder="https://example.com"
                className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-white/75">
                {ui.campaigns.descLabel} ({editLang.toUpperCase()})
              </label>
              <textarea
                rows={3}
                value={selected.description[editLang]}
                onChange={(e) =>
                  updateSelected((c) => ({
                    ...c,
                    description: { ...c.description, [editLang]: e.target.value },
                  }))
                }
                className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
              />
            </div>

            <div className="max-w-xs">
              <ImageUploadSlot
                label={ui.campaigns.coverLabel}
                value={selected.cover}
                aspectClass="aspect-[2/3]"
                ui={ui}
                onChange={(url) => updateSelected((c) => ({ ...c, cover: url }))}
              />
            </div>

            <GalleryManager
              title={`${ui.campaigns.photosHeading} — ${selected.title[editLang] || selected.title.pl}`}
              photos={selected.photos}
              ui={ui}
              onChange={(next) => updateSelected((c) => ({ ...c, photos: next }))}
            />
          </div>
        )}
      </div>
    </div>
  );
};
