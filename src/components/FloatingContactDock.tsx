import React from 'react';
import { WhatsappLogo, Phone, CalendarCheck } from '@phosphor-icons/react';
import { CONTACT_INFO } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { useBooking } from '../context/BookingContext';

export const FloatingContactDock: React.FC = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();

  return (
    <div
      aria-label="Quick contact"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
    >
      {/* Quick Book */}
      <button
        type="button"
        onClick={() => openBooking()}
        aria-label={t.contact.bookCta}
        title={t.contact.bookCta}
        className="cursor-pointer group flex h-12 items-center gap-2.5 border border-white/25 bg-black/90 px-3.5 text-white shadow-lg backdrop-blur-xs transition-all hover:bg-white hover:text-black active:scale-[0.97]"
      >
        <CalendarCheck size={20} weight="regular" />
        <span className="hidden md:inline text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
          {t.contact.bookCta}
        </span>
      </button>

      {/* Direct Phone */}
      <a
        href={`tel:${CONTACT_INFO.phoneGETel}`}
        aria-label={`${t.contact.callCta} ${CONTACT_INFO.phoneGE}`}
        title={CONTACT_INFO.phoneGE}
        className="flex h-12 w-12 items-center justify-center border border-white/25 bg-black/90 text-white shadow-lg backdrop-blur-xs transition-all hover:bg-white hover:text-black active:scale-[0.97]"
      >
        <Phone size={22} weight="regular" />
      </a>

      {/* Direct WhatsApp */}
      <a
        href={`https://wa.me/${CONTACT_INFO.phoneGEWa}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        className="flex h-12 w-12 items-center justify-center bg-[#25D366] text-black shadow-lg transition-all hover:brightness-110 active:scale-[0.97]"
      >
        <WhatsappLogo size={26} weight="fill" />
      </a>
    </div>
  );
};
