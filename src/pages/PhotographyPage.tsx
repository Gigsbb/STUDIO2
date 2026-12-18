import React, { useState, useMemo } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import {
  PHOTOGRAPHY_GALLERIES,
  PRODUCT_CAMPAIGNS,
  imgSrc,
} from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

interface PhotographyPageProps {
  onOpenMenu: () => void;
}

const VALID_CATEGORIES = ['portret', 'reportaz', 'lifestyle', 'produkt', 'wnetrza', 'podroze'];

export const PhotographyPage: React.FC<PhotographyPageProps> = ({ onOpenMenu }) => {
  const { category = 'portret' } = useParams<{ category: string }>();
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!VALID_CATEGORIES.includes(category)) {
    return <Navigate to="/fotograf/portret" replace />;
  }

  const photos = PHOTOGRAPHY_GALLERIES[category] ?? [];

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      photos.map((p, idx) => ({
        src: imgSrc(p.id),
        caption: category === 'podroze' ? t.photography.travelCaptions[idx] : undefined,
      })),
    [photos, category, t.photography.travelCaptions]
  );

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={t.photography.pageTitle} />

      {/* Category Tabs (Exact studiopat.pl white L-bracket active indicator) */}
      <section className="px-5 sm:px-10 lg:px-[100px] pt-2 pb-10">
        <nav
          aria-label={t.photography.pageTitle}
          className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center items-start gap-x-10 lg:gap-x-14 gap-y-5"
        >
          {t.photography.tabs.map((tab) => {
            const active = tab.id === category;
            return (
              <Link
                key={tab.id}
                to={`/fotograf/${tab.id}`}
                onClick={() => setLightboxIndex(null)}
                className={[
                  'relative block pt-2.5 pl-2.5 text-xs sm:text-sm uppercase leading-tight tracking-wider transition-opacity',
                  active ? 'text-white font-semibold' : 'text-white/75 hover:text-white',
                ].join(' ')}
              >
                {active && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-px w-12 bg-white"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-11 w-px bg-white"
                    />
                  </>
                )}
                <span className="block">{tab.line1}</span>
                <span className="block font-normal opacity-85">{tab.line2}</span>
              </Link>
            );
          })}
        </nav>

        <p className="mt-9 max-w-3xl text-base sm:text-lg font-normal leading-relaxed text-white/95">
          {t.photography.descriptions[category]}
        </p>
      </section>

      {/* Gallery Surface (#242424 strictly inside 1440px shell) */}
      <section className="w-full bg-[#242424] py-10 sm:py-14 px-5 sm:px-10 lg:px-[52px]">
        {category === 'produkt' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {PRODUCT_CAMPAIGNS.map((camp) => {
              const copy = t.photography.campaigns[camp.slug];
              return (
                <Link
                  key={camp.slug}
                  to={`/fotograf/produkt/${camp.slug}`}
                  className="group flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden bg-zinc-900">
                    <img
                      src={imgSrc(camp.cover)}
                      alt={copy.title}
                      width={440}
                      height={660}
                      loading="lazy"
                      className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-3 flex flex-col gap-0.5">
                    <h2 className="text-lg font-normal text-white group-hover:underline underline-offset-4">
                      {copy.title}
                    </h2>
                    <p className="text-xs uppercase tracking-wider text-white/75">
                      {copy.typeLabel} — <strong className="text-white">{t.photography.viewProject}</strong>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {photos.map((photo, idx) => (
              <figure
                key={photo.id}
                className={photo.wide ? 'sm:col-span-2 flex flex-col' : 'flex flex-col'}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="cursor-pointer group relative w-full overflow-hidden bg-zinc-900 text-left focus-visible:ring-2 focus-visible:ring-white"
                >
                  <img
                    src={imgSrc(photo.id)}
                    alt={
                      category === 'podroze'
                        ? t.photography.travelCaptions[idx] ?? `Travel ${idx + 1}`
                        : `StudioPat ${category} ${idx + 1}`
                    }
                    loading="lazy"
                    className={[
                      'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                      photo.wide ? 'aspect-[1120/660]' : 'aspect-[2/3]',
                    ].join(' ')}
                  />
                </button>
                {category === 'podroze' && t.photography.travelCaptions[idx] && (
                  <figcaption className="mt-2 text-xs sm:text-sm text-white/85 tracking-wide">
                    {t.photography.travelCaptions[idx]}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </section>

      <ContactFooter
        defaultBookingService={
          category === 'produkt'
            ? 'product'
            : category === 'lifestyle'
            ? 'lifestyle'
            : category === 'wnetrza'
            ? 'interior'
            : category === 'reportaz'
            ? 'reportage'
            : 'portrait'
        }
      />

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageShell>
  );
};
