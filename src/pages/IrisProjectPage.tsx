import React, { useState, useMemo } from 'react';
import { CalendarCheck, Phone, WhatsappLogo, EnvelopeSimple } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { CONTACT_INFO, IRIS_ASSETS, imgSrc } from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

interface IrisProjectPageProps {
  onOpenMenu: () => void;
}

export const IrisProjectPage: React.FC<IrisProjectPageProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const artworkItems = useMemo(
    () =>
      IRIS_ASSETS.artworkGallery.map((id, i) => ({
        src: imgSrc(id),
        caption: `${t.iris.pageTitle} #${i + 1}`,
      })),
    [t.iris.pageTitle]
  );

  const exhibitionItems = useMemo(
    () =>
      IRIS_ASSETS.exhibitionGallery.map((p, i) => ({
        src: imgSrc(p.id),
        caption: `${t.iris.exhibitionTitle} — ${i + 1}`,
      })),
    [t.iris.exhibitionTitle]
  );

  const openGallery = (items: LightboxItem[], idx: number) => {
    setLightboxItems(items);
    setLightboxIndex(idx);
  };

  const scrollToPricing = () => {
    document.getElementById('iris-pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={t.iris.pageTitle} />

      {/* Subtitle in black header band (matching studiopat.pl/projekt-zdjecie-oka.html) */}
      <section className="px-5 sm:px-10 lg:px-[43px] pt-1 pb-8">
        <p className="text-lg sm:text-[22px] font-normal text-white">{t.iris.subtitle}</p>
      </section>

      {/* Main White Editorial Surface (strictly inside 1440px shell, matching #ayr #FFFFFF) */}
      <section className="w-full bg-white text-black px-5 sm:px-10 lg:px-[52px] py-12 sm:py-16 space-y-10 sm:space-y-14">
        {/* Centered Intro Statement (matching studiopat.pl #bac) */}
        <p className="mx-auto max-w-3xl text-center text-base sm:text-xl font-semibold leading-relaxed text-black">
          {t.iris.intro}
        </p>

        {/* Card 1: Artistic Interior Decor (Left text + Right room banner & iris detail) */}
        <div className="rounded-xl bg-[#F6F6F6] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug text-black">
              {t.iris.decorTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-black/85">
              {t.iris.decorBody}
            </p>
            <button
              type="button"
              onClick={scrollToPricing}
              className="cursor-pointer mt-2 inline-flex h-[40px] w-[165px] items-center justify-center bg-black text-sm font-semibold text-white hover:bg-zinc-800 active:scale-[0.98] transition-all"
            >
              {t.iris.seePricingBtn}
            </button>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-8 overflow-hidden">
              <img
                src={imgSrc(IRIS_ASSETS.decorBanner)}
                alt={t.iris.decorTitle}
                loading="lazy"
                className="w-full aspect-[910/480] object-cover"
              />
            </div>
            <div className="sm:col-span-4 overflow-hidden">
              <img
                src={imgSrc(IRIS_ASSETS.artworkGallery[0])}
                alt="Iris detail"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Unforgettable Date (Left iris detail & room banner + Right text) */}
        <div className="rounded-xl bg-[#F6F6F6] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-4 overflow-hidden">
              <img
                src={imgSrc(IRIS_ASSETS.artworkGallery[1])}
                alt="Iris detail"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="sm:col-span-8 overflow-hidden">
              <img
                src={imgSrc(IRIS_ASSETS.dateBanner)}
                alt={t.iris.dateTitle}
                loading="lazy"
                className="w-full aspect-[910/480] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug text-black">
              {t.iris.dateTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-black/85">
              {t.iris.dateBody}
            </p>
            <button
              type="button"
              onClick={scrollToPricing}
              className="cursor-pointer mt-2 inline-flex h-[40px] w-[165px] items-center justify-center bg-black text-sm font-semibold text-white hover:bg-zinc-800 active:scale-[0.98] transition-all"
            >
              {t.iris.seePricingBtn}
            </button>
          </div>
        </div>

        {/* Highlight Strip + 3 Square Photos */}
        <div className="rounded-xl bg-[#F6F6F6] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-black leading-snug">
              {t.iris.highlightTitle}
            </h2>
            <p className="text-sm sm:text-base text-black/80 leading-relaxed">
              {t.iris.highlightBody}
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-4">
            {IRIS_ASSETS.trioTop.map((id) => (
              <img
                key={id}
                src={imgSrc(id)}
                alt="Iris art frame"
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
            ))}
          </div>
        </div>

        {/* Iris Artwork Gallery (17 real macro iris artworks) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {IRIS_ASSETS.artworkGallery.map((id, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => openGallery(artworkItems, idx)}
              className="cursor-pointer group overflow-hidden bg-black aspect-square"
            >
              <img
                src={imgSrc(id)}
                alt={`${t.iris.pageTitle} ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {/* Finish Comparison: MAT vs GLOSS */}
        <div className="rounded-xl bg-[#F6F6F6] p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-normal text-black">{t.iris.finishTitle}</h2>
          <p className="mt-2 text-sm font-bold uppercase tracking-wider text-black/80">
            {t.iris.samePriceNote}
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={imgSrc(IRIS_ASSETS.matteImg)}
                alt={t.iris.matteTitle}
                loading="lazy"
                className="w-full sm:w-44 aspect-square object-cover shrink-0"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-bold uppercase text-black">{t.iris.matteTitle}</h3>
                <p className="text-sm sm:text-base text-black/80 leading-relaxed">
                  {t.iris.matteBody}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={imgSrc(IRIS_ASSETS.glossImg)}
                alt={t.iris.glossTitle}
                loading="lazy"
                className="w-full sm:w-44 aspect-square object-cover shrink-0"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-bold uppercase text-black">{t.iris.glossTitle}</h3>
                <p className="text-sm sm:text-base text-black/80 leading-relaxed">
                  {t.iris.glossBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Table + Voucher Card (#iris-pricing) */}
        <div id="iris-pricing" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-xl bg-[#F6F6F6] p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-12 gap-2 border-b border-black/15 pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-black">
                <div className="col-span-5">Format</div>
                <div className="col-span-3 text-center">{t.iris.pricingSingle}</div>
                <div className="col-span-4 text-center">{t.iris.pricingTogether}</div>
              </div>

              <div className="divide-y divide-black/10">
                {t.iris.pricingRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 items-center gap-2 py-3.5 text-sm sm:text-base"
                  >
                    <div className="col-span-5 font-normal text-black">{row.label}</div>
                    <div className="col-span-3 text-center">
                      <span className="inline-block rounded-lg bg-black px-3 py-1.5 text-xs sm:text-sm text-white whitespace-nowrap">
                        {row.single}{' '}
                        <span className="text-white/65 text-[11px]">{t.iris.netLabel}</span>
                      </span>
                    </div>
                    <div className="col-span-4 text-center">
                      <span className="inline-block rounded-lg bg-black px-3 py-1.5 text-xs sm:text-sm text-white whitespace-nowrap">
                        {row.together}{' '}
                        <span className="text-white/65 text-[11px]">{t.iris.netLabel}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2 text-xs text-black/70 leading-relaxed">
                <p>{t.iris.footnote1}</p>
                <p>{t.iris.footnote2}</p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => openBooking('iris')}
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-black px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-zinc-800 active:scale-[0.98] transition-all"
              >
                <CalendarCheck size={19} />
                <span>{t.iris.bookVoucherBtn}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <img
              src={imgSrc(IRIS_ASSETS.voucherVisual)}
              alt={t.iris.bookVoucherBtn}
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <div className="rounded-xl bg-black p-6 text-white space-y-4">
              <p className="text-sm sm:text-base leading-relaxed">{t.iris.ctaTitle}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${CONTACT_INFO.phoneGEWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:brightness-110 transition-all"
                >
                  <WhatsappLogo size={18} weight="fill" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phonePLTel}`}
                  className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                >
                  <Phone size={16} />
                  <span>{CONTACT_INFO.phonePL}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                >
                  <EnvelopeSimple size={16} />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Exhibition Section ("Sztuka spojrzenia") */}
        <div className="border-t border-black/15 pt-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-normal text-black leading-snug">
                {t.iris.exhibitionTitle}
              </h2>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {IRIS_ASSETS.trioMid.map((id) => (
                  <img
                    key={id}
                    src={imgSrc(id)}
                    alt="Exhibition detail"
                    loading="lazy"
                    className="w-full aspect-square object-cover"
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-black/85 leading-relaxed">
              <p>{t.iris.exhibitionP1}</p>
              <p>{t.iris.exhibitionP2}</p>
              <p>{t.iris.exhibitionP3}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {IRIS_ASSETS.exhibitionGallery.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openGallery(exhibitionItems, idx)}
                className={[
                  'cursor-pointer group overflow-hidden bg-zinc-200',
                  photo.wide ? 'col-span-2' : '',
                ].join(' ')}
              >
                <img
                  src={imgSrc(photo.id)}
                  alt={`${t.iris.exhibitionTitle} ${idx + 1}`}
                  loading="lazy"
                  className={[
                    'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                    photo.wide ? 'aspect-[1120/660]' : 'aspect-[2/3]',
                  ].join(' ')}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Contact Footer matching studiopat.pl (NO inline booking box) */}
      <ContactFooter defaultBookingService="iris" />

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageShell>
  );
};
