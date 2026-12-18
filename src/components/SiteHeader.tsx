import React from 'react';
import { Link } from 'react-router-dom';
import { WhatsappLogo, Phone } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_INFO, HOME_ASSETS, imgSrc } from '../data/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';

interface SiteHeaderProps {
  onOpenMenu: () => void;
  pageTitle?: string;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onOpenMenu, pageTitle }) => {
  const { t } = useLanguage();

  return (
    <header className="w-full bg-black text-white px-5 sm:px-10 lg:px-[43px] pt-6 sm:pt-7 pb-4">
      <div className="flex items-start justify-between gap-4">
        {/* Left: PAT. Logo + stacked subtitle underneath (matching studiopat.pl subpages) */}
        <div className="flex flex-col items-start gap-2.5">
          <Link to="/" aria-label={t.nav.home} className="shrink-0">
            <img
              src={imgSrc(HOME_ASSETS.logoSmall)}
              alt="PAT. StudioPat"
              width={117}
              height={78}
              className="h-12 sm:h-[74px] w-auto object-contain"
            />
          </Link>
          <span className="text-[11px] sm:text-[13px] uppercase tracking-wider text-white/90 whitespace-pre-line leading-snug">
            {t.nav.subtitle}
          </span>
        </div>

        {/* Right: Controls row + Right-aligned page title (matching studiopat.pl) */}
        <div className="flex flex-col items-end gap-5 sm:gap-7">
          <div className="flex items-center gap-2 sm:gap-3.5 pt-1">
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

          {pageTitle && (
            <h1 className="text-right text-2xl sm:text-4xl lg:text-[40px] font-bold uppercase tracking-wide text-white leading-tight">
              {pageTitle}
            </h1>
          )}
        </div>
      </div>
    </header>
  );
};
