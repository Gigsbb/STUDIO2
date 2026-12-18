import React from 'react';
import { Link } from 'react-router-dom';
import { CaretDown, WhatsappLogo, Phone } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_INFO, HOME_ASSETS, imgSrc } from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ContactFooter } from '../components/ContactFooter';

interface HomePageProps {
  onOpenMenu: () => void;
}

const STRIP_LINKS = [
  '/fotograf/lifestyle',
  '/fotograf/portret',
  '/fotograf/produkt',
  '/projekt-zdjecie-oka',
  '/ilustrator',
  '/fotograf/portret',
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageShell>
      {/* HERO SECTION (#000000, exact 1440px proportions matching studiopat.pl) */}
      <section className="relative w-full bg-black pt-6 sm:pt-11 pb-8 sm:pb-12 overflow-hidden">
        <div className="px-5 sm:px-10 lg:px-[43px]">
          {/* Top Bar */}
          <div className="flex items-start justify-between gap-4">
            <Link to="/" aria-label={t.nav.home} className="shrink-0">
              <img
                src={imgSrc(HOME_ASSETS.logoLarge)}
                alt="PAT. StudioPat"
                width={396}
                height={265}
                className="w-[170px] sm:w-[270px] lg:w-[396px] h-auto object-contain"
              />
            </Link>

            <div className="flex flex-col items-end gap-5 sm:gap-8">
              <div className="flex items-center gap-2 sm:gap-3.5">
                <a
                  href={`https://wa.me/${CONTACT_INFO.phoneGEWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className="hidden sm:inline-flex h-8 w-8 items-center justify-center border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors"
                >
                  <WhatsappLogo size={17} weight="fill" />
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phoneGETel}`}
                  aria-label={t.contact.callCta}
                  title={CONTACT_INFO.phoneGE}
                  className="hidden sm:inline-flex h-8 w-8 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors"
                >
                  <Phone size={16} weight="regular" />
                </a>
                <LanguageSwitcher compact />
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="cursor-pointer ml-1 sm:ml-2 text-base sm:text-[22px] font-bold uppercase tracking-wider text-white hover:opacity-75 transition-opacity py-1"
                >
                  {t.nav.menu}
                </button>
              </div>

              {/* Hero Tagline (#bjr: left 607px, top 206px, width 662px) */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="hidden md:block max-w-[662px] text-left text-lg lg:text-[22px] font-normal leading-snug text-white pt-4 lg:pt-14 lg:pr-12"
              >
                {t.home.tagline}
              </motion.p>
            </div>
          </div>

          {/* Mobile Tagline */}
          <p className="md:hidden mt-6 text-base sm:text-lg font-normal leading-snug text-white">
            {t.home.tagline}
          </p>
        </div>

        {/* Exact 6-Square Horizontal Photo Strip clipped cleanly at 1440px edges (-43px bleed) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-7 sm:mt-9 w-full overflow-hidden"
        >
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-[15px] px-4 sm:px-0 lg:-mx-[43px]">
            {HOME_ASSETS.heroStrip.map((imgId, idx) => (
              <Link
                key={imgId}
                to={STRIP_LINKS[idx]}
                className="group relative aspect-square overflow-hidden bg-zinc-900 block"
              >
                <img
                  src={imgSrc(imgId)}
                  alt={`StudioPat showcase ${idx + 1}`}
                  width={242}
                  height={242}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Centered Role Subtitle + Down Chevron */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center px-6 text-center">
          <p className="text-xs sm:text-base font-normal uppercase tracking-wider text-white whitespace-pre-line leading-relaxed">
            {t.nav.subtitle}
          </p>
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label={t.home.aboutTitleLine1}
            className="cursor-pointer mt-3 flex h-9 w-9 items-center justify-center text-white/85 hover:text-white transition-transform hover:translate-y-0.5"
          >
            <CaretDown size={22} weight="regular" />
          </button>
        </div>
      </section>

      {/* ABOUT + CREATIVE PROCESS SECTION (Exact Black-to-#EEEEEE Split inside 1440px) */}
      <section id="about" className="relative w-full">
        {/* Background split: top 140px black on desktop, rest #EEEEEE */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 h-[148px] bg-black"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 lg:top-[148px] bottom-0 bg-[#EEEEEE]"
        />

        <div className="relative px-6 sm:px-10 lg:px-[100px] pt-10 lg:pt-3 pb-16 lg:pb-24">
          {/* Portrait + Bio Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Overlapping Large Square B&W Portrait (#bjn, 560x560) */}
            <div className="lg:col-span-5">
              <img
                src={imgSrc(HOME_ASSETS.portraitBio)}
                alt="Patrycja Guz — StudioPat"
                width={560}
                height={560}
                loading="lazy"
                className="w-full max-w-[560px] aspect-square object-cover bg-zinc-900"
              />
            </div>

            {/* Heading (white on black band on desktop, black on mobile) + Bio (#bju) */}
            <div className="lg:col-span-7 lg:pl-6">
              <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-normal uppercase leading-[1.2] text-black lg:text-white lg:min-h-[135px] flex flex-col justify-start">
                <span>{t.home.aboutTitleLine1}</span>
                <span>{t.home.aboutTitleLine2}</span>
              </h1>

              <div className="mt-6 lg:mt-10 max-w-[611px] space-y-5 text-sm sm:text-base font-normal leading-relaxed text-black">
                <p>{t.home.aboutP1}</p>
                <p>{t.home.aboutP2}</p>
                <p>
                  {t.home.aboutP3Before}
                  <Link
                    to="/projekt-zdjecie-oka"
                    className="uppercase underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    {t.home.aboutP3Highlight}
                  </Link>
                  {t.home.aboutP3After}
                </p>
                <p>
                  {t.home.aboutP4Before}
                  <strong className="font-bold">{t.home.aboutP4Highlight}</strong>
                  {t.home.aboutP4After}
                </p>
                <p>
                  {t.home.aboutP5Before}
                  <a
                    href={CONTACT_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    {t.home.aboutP5Handle}
                  </a>
                  {t.home.aboutP5After}
                </p>
              </div>
            </div>
          </div>

          {/* CREATIVE PROCESS (PROCES TWÓRCZY — 3x2 grid on #EEEEEE) */}
          <div className="mt-16 sm:mt-20 lg:mt-24">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-normal uppercase tracking-normal text-black">
              {t.home.processTitle}
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-10 lg:gap-y-12">
              {t.home.processItems.map((item) => (
                <div key={item.title} className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold uppercase text-black leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-normal leading-relaxed text-black/90">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* OVERLAPPING STUDIO & PORTRAIT PAIR (#bkq & #bkr straddling #EEEEEE -> #000000) */}
        <div className="relative w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#EEEEEE]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-black"
          />

          <div className="relative px-6 sm:px-10 lg:px-[100px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-16">
              <div className="overflow-hidden bg-zinc-900">
                <img
                  src={imgSrc(HOME_ASSETS.studioPair[0])}
                  alt="StudioPat — Studio workspace"
                  width={560}
                  height={392}
                  loading="lazy"
                  className="w-full aspect-[560/392] object-cover"
                />
              </div>
              <div className="overflow-hidden bg-zinc-900">
                <img
                  src={imgSrc(HOME_ASSETS.studioPair[1])}
                  alt="StudioPat — Artistic portrait"
                  width={560}
                  height={392}
                  loading="lazy"
                  className="w-full aspect-[560/392] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXACT STUDIOPAT CONTACT FOOTER (NO INLINE BOOKING BOX) */}
      <ContactFooter />
    </PageShell>
  );
};
