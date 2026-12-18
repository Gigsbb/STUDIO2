import React from 'react';
import {
  CaretUp,
  Phone,
  WhatsappLogo,
  EnvelopeSimple,
  CalendarCheck,
} from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { CONTACT_INFO } from '../data/portfolio';

interface ContactFooterProps {
  defaultBookingService?: string;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  defaultBookingService = 'iris',
}) => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-black text-white">
      <div className="px-6 sm:px-10 lg:px-[52px] pt-14 pb-16 sm:pt-16 sm:pb-20">
        {/* Back to top */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={scrollToTop}
            className="cursor-pointer group inline-flex items-center gap-3 text-lg sm:text-[22px] font-normal uppercase tracking-wider text-white hover:opacity-75 transition-opacity"
          >
            <CaretUp
              size={20}
              weight="regular"
              className="transition-transform group-hover:-translate-y-1"
            />
            <span>{t.nav.backToTop}</span>
          </button>

          <button
            type="button"
            onClick={() => openBooking(defaultBookingService)}
            className="cursor-pointer inline-flex items-center gap-2.5 border border-white/35 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-black hover:bg-zinc-200 active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <CalendarCheck size={18} weight="regular" />
            <span>{t.contact.bookCta}</span>
          </button>
        </div>

        {/* Exact StudioPat Giant Uppercase Contact Stack */}
        <div className="mt-14 sm:mt-20 space-y-9 sm:space-y-11">
          {/* Studio Location */}
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white/80">
              {t.contact.visitLabel}
            </p>
            <p className="mt-1 text-3xl sm:text-4xl lg:text-[50px] font-normal uppercase leading-tight tracking-tight text-white">
              {t.contact.visitValue}
            </p>
          </div>

          {/* Phone & Direct WhatsApp */}
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white/80">
              {t.contact.callLabel}
            </p>
            <div className="mt-1.5 flex flex-col xl:flex-row xl:items-center gap-3 xl:gap-5">
              {/* Georgian number */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${CONTACT_INFO.phoneGETel}`}
                  className="inline-flex items-center gap-2.5 text-2xl sm:text-4xl lg:text-[50px] font-normal uppercase leading-tight tracking-tight text-white hover:opacity-75 transition-opacity"
                >
                  <Phone size={26} weight="regular" className="shrink-0 opacity-80 hidden sm:inline" />
                  <span>{CONTACT_INFO.phoneGE}</span>
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO.phoneGEWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${CONTACT_INFO.phoneGE}`}
                  title={`WhatsApp ${CONTACT_INFO.phoneGE}`}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#25D366]/60 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors"
                >
                  <WhatsappLogo size={22} weight="fill" />
                </a>
              </div>

              <span className="hidden xl:inline text-4xl text-white/40">/</span>

              {/* Polish number */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${CONTACT_INFO.phonePLTel}`}
                  className="inline-flex items-center gap-2.5 text-2xl sm:text-4xl lg:text-[50px] font-normal uppercase leading-tight tracking-tight text-white hover:opacity-75 transition-opacity"
                >
                  <Phone size={26} weight="regular" className="shrink-0 opacity-80 hidden sm:inline" />
                  <span>{CONTACT_INFO.phonePL}</span>
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO.phonePLWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${CONTACT_INFO.phonePL}`}
                  title={`WhatsApp ${CONTACT_INFO.phonePL}`}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#25D366]/60 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors"
                >
                  <WhatsappLogo size={22} weight="fill" />
                </a>
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-white/80">
              {t.contact.emailLabel}
            </p>
            <div className="mt-1">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-3 text-2xl sm:text-4xl lg:text-[50px] font-normal uppercase leading-tight tracking-tight text-white hover:opacity-75 transition-opacity break-all"
              >
                <EnvelopeSimple size={28} weight="regular" className="shrink-0 opacity-80 hidden sm:inline" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Exact White Copyright Bar (#FFFFFF, height 107px, strictly inside 1440px shell) */}
      <div className="w-full bg-white text-black">
        <div className="flex min-h-[107px] items-center justify-center px-6 py-6 text-center">
          <p className="text-sm sm:text-base font-normal text-black">{t.contact.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
