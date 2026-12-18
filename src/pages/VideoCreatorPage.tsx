import React from 'react';
import { Play } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { VIDEO_REELS, imgSrc } from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';

interface VideoCreatorPageProps {
  onOpenMenu: () => void;
}

export const VideoCreatorPage: React.FC<VideoCreatorPageProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={t.video.pageTitle} />

      <section className="px-5 sm:px-10 lg:px-[43px] pt-2 pb-10">
        <p className="max-w-4xl text-base sm:text-lg font-normal leading-relaxed text-white/95">
          {t.video.intro}
        </p>
      </section>

      {/* #242424 Gallery Surface matching studiopat.pl/tworca-wideo.html */}
      <section className="w-full bg-[#242424] py-12 sm:py-16 px-6 sm:px-12 lg:px-[160px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-14 lg:gap-x-20 gap-y-14">
          {VIDEO_REELS.map((reel, idx) => {
            const item = t.video.items[idx];
            return (
              <article key={reel.id} className="group flex flex-col justify-between">
                <div>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block overflow-hidden bg-zinc-900"
                  >
                    <img
                      src={imgSrc(reel.id)}
                      alt={item.title}
                      width={440}
                      height={660}
                      loading="lazy"
                      className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <span className="flex h-12 w-12 items-center justify-center bg-white text-black">
                        <Play size={22} weight="fill" />
                      </span>
                    </span>
                  </a>

                  <p className="mt-5 text-sm leading-relaxed text-white/90">
                    <strong className="font-bold text-white">{item.title}</strong>{' '}
                    <span>{item.description}</span>
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[40px] w-[165px] items-center justify-center bg-white text-sm font-semibold uppercase tracking-wider text-black transition-all hover:bg-zinc-200 active:scale-[0.98]"
                  >
                    {t.video.watchBtn}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ContactFooter defaultBookingService="video" />
    </PageShell>
  );
};
