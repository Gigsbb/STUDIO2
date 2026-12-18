import React from 'react';
import { useLocation } from 'react-router-dom';
import { WhatsappLogo, Phone, CalendarCheck } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { useCms } from '../cms/CmsContext';
import { cleanTel, cleanWhatsApp } from '../cms/types';

export const FloatingContactDock: React.FC = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const { cms } = useCms();
  const location = useLocation();

  // Hide public contact dock inside Admin Panel
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <div
      aria-label="Quick contact"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
    >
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

      <a
        href={`tel:${cleanTel(cms.contact.phoneGE)}`}
        aria-label={`${t.contact.callCta} ${cms.contact.phoneGE}`}
        title={cms.contact.phoneGE}
        className="flex h-12 w-12 items-center justify-center border border-white/25 bg-black/90 text-white shadow-lg backdrop-blur-xs transition-all hover:bg-white hover:text-black active:scale-[0.97]"
      >
        <Phone size={22} weight="regular" />
      </a>

      <a
        href={`https://wa.me/${cleanWhatsApp(cms.contact.phoneGE)}`}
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
