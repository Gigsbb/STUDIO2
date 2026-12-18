import React, { useState, useMemo } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowSquareOut } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { PRODUCT_CAMPAIGNS, imgSrc } from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

interface ProductCampaignPageProps {
  onOpenMenu: () => void;
}

export const ProductCampaignPage: React.FC<ProductCampaignPageProps> = ({ onOpenMenu }) => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const campaign = PRODUCT_CAMPAIGNS.find((c) => c.slug === slug);
  if (!campaign) {
    return <Navigate to="/fotograf/produkt" replace />;
  }

  const copy = t.photography.campaigns[campaign.slug];

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      campaign.photos.map((p, idx) => ({
        src: imgSrc(p.id),
        caption: `${copy.title} — ${idx + 1}`,
      })),
    [campaign.photos, copy.title]
  );

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={copy.title} />

      <section className="px-5 sm:px-10 lg:px-[100px] pt-2 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/fotograf/produkt"
            className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-wider text-white/75 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>{t.photography.backToCampaigns}</span>
          </Link>

          {campaign.website && (
            <a
              href={campaign.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
            >
              <span>{campaign.website.replace(/^https?:\/\//, '')}</span>
              <ArrowSquareOut size={16} />
            </a>
          )}
        </div>

        <p className="mt-6 max-w-3xl text-base sm:text-lg font-normal leading-relaxed text-white/90">
          {copy.description}
        </p>
      </section>

      <section className="w-full bg-[#242424] py-10 sm:py-14 px-5 sm:px-10 lg:px-[52px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {campaign.photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={[
                'cursor-pointer group relative overflow-hidden bg-zinc-900 text-left',
                photo.wide ? 'sm:col-span-2' : '',
              ].join(' ')}
            >
              <img
                src={imgSrc(photo.id)}
                alt={`${copy.title} ${idx + 1}`}
                loading="lazy"
                className={[
                  'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                  photo.wide ? 'aspect-[1120/660]' : 'aspect-[4/5]',
                ].join(' ')}
              />
            </button>
          ))}
        </div>
      </section>

      <ContactFooter defaultBookingService="product" />

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageShell>
  );
};
