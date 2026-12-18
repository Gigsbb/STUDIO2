import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCms } from '../cms/CmsContext';
import { resolveImgSrc } from '../cms/types';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

interface IllustratorPageProps {
  onOpenMenu: () => void;
}

export const IllustratorPage: React.FC<IllustratorPageProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();
  const { cms } = useCms();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      cms.illustratorGallery.map((item, i) => ({
        src: resolveImgSrc(item.id),
        caption: `${t.illustrator.pageTitle} — ${i + 1}`,
      })),
    [cms.illustratorGallery, t.illustrator.pageTitle]
  );

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={t.illustrator.pageTitle} />

      <section className="px-5 sm:px-10 lg:px-[43px] pt-2 pb-10">
        <p className="max-w-4xl text-base sm:text-lg font-normal leading-relaxed text-white/95">
          {t.illustrator.intro}
        </p>
      </section>

      <section className="w-full bg-[#242424] py-10 sm:py-14 px-5 sm:px-10 lg:px-[52px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {cms.illustratorGallery.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={[
                'cursor-pointer group overflow-hidden bg-zinc-900',
                item.wide ? 'sm:col-span-2' : '',
              ].join(' ')}
            >
              <img
                src={resolveImgSrc(item.id)}
                alt={`${t.illustrator.pageTitle} ${idx + 1}`}
                loading="lazy"
                className={[
                  'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                  item.wide ? 'aspect-[1210/660]' : 'aspect-[4/5]',
                ].join(' ')}
              />
            </button>
          ))}
        </div>
      </section>

      <ContactFooter defaultBookingService="design" />

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageShell>
  );
};
