import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsappLogo, Phone, CalendarCheck } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { useCms } from '../cms/CmsContext';
import { cleanTel, cleanWhatsApp, resolveImgSrc } from '../cms/types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const POSTS_LABEL = {
  pl: 'AKTUALNOŚCI',
  ka: 'პოსტები',
  en: 'POSTS',
};

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const { cms } = useCms();
  const location = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const customMenuPages = cms.posts
    .filter((p) => p.published && p.showInMenu)
    .map((p) => ({
      to: `/p/${p.slug || p.id}`,
      label: p.title[lang] || p.title.pl || p.title.ka || p.title.en,
      match: `/p/${p.slug || p.id}`,
    }));

  const navLinks = [
    { to: '/fotograf/portret', label: t.nav.photographer, match: '/fotograf' },
    { to: '/tworca-wideo', label: t.nav.videoCreator, match: '/tworca-wideo' },
    { to: '/projekt-zdjecie-oka', label: t.nav.irisProject, match: '/projekt-zdjecie-oka' },
    { to: '/ilustrator', label: t.nav.illustrator, match: '/ilustrator' },
    { to: '/projektant-graficzny', label: t.nav.graphicDesigner, match: '/projektant-graficzny' },
    ...customMenuPages,
    ...(cms.showPostsPageInMenu ? [{ to: '/posts', label: POSTS_LABEL[lang], match: '/posts' }] : []),
  ];

  const socials = [
    { label: 'INSTAGRAM', href: cms.contact.socials.instagram },
    { label: 'FACEBOOK', href: cms.contact.socials.facebook },
    { label: 'LINKED IN', href: cms.contact.socials.linkedin },
    { label: 'BEHANCE', href: cms.contact.socials.behance },
  ].filter((s) => Boolean(s.href));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black text-white"
        >
          <div className="mx-auto flex min-h-[100dvh] max-w-[1440px] flex-col justify-between px-6 sm:px-10 lg:px-12 py-6 sm:py-8">
            <div className="flex items-center justify-between gap-4">
              <Link to="/" onClick={onClose} aria-label={t.nav.home} className="shrink-0">
                <img
                  src={resolveImgSrc(cms.homeAssets.logoSmall)}
                  alt="PAT. StudioPat"
                  width={117}
                  height={78}
                  className="h-14 sm:h-[78px] w-auto object-contain"
                />
              </Link>

              <div className="flex items-center gap-4 sm:gap-6">
                <LanguageSwitcher />
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer text-base sm:text-[22px] font-normal uppercase tracking-wider text-white hover:opacity-75 transition-opacity py-2"
                >
                  {t.nav.close}
                </button>
              </div>
            </div>

            <div className="my-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-4 order-2 lg:order-1 space-y-6">
                <p className="text-sm uppercase tracking-wider text-white/80 whitespace-pre-line leading-relaxed">
                  {t.nav.subtitle}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`https://wa.me/${cleanWhatsApp(cms.contact.phoneGE)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#25D366]/60 bg-[#25D366]/10 px-4 py-2.5 text-xs uppercase tracking-wider text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors"
                  >
                    <WhatsappLogo size={18} weight="fill" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${cleanTel(cms.contact.phoneGE)}`}
                    className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <Phone size={16} weight="regular" />
                    <span>{cms.contact.phoneGE}</span>
                  </a>
                </div>
              </div>

              <nav className="lg:col-span-8 order-1 lg:order-2 flex flex-col items-start lg:items-end space-y-3 sm:space-y-4">
                {navLinks.map((item) => {
                  const isActive = location.pathname.startsWith(item.match);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={[
                        'text-2xl sm:text-4xl lg:text-[40px] leading-tight uppercase font-normal tracking-wide transition-opacity',
                        isActive
                          ? 'text-white underline underline-offset-8 decoration-1'
                          : 'text-white/90 hover:opacity-65',
                      ].join(' ')}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openBooking();
                  }}
                  className="cursor-pointer mt-2 inline-flex items-center gap-3 border border-white px-6 py-3 text-base sm:text-lg uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                >
                  <CalendarCheck size={22} weight="regular" />
                  <span>{t.nav.bookSession}</span>
                </button>
              </nav>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm uppercase tracking-wider text-white/70">
                <a href={`tel:${cleanTel(cms.contact.phoneGE)}`} className="hover:text-white transition-colors">
                  {cms.contact.phoneGE}
                </a>
                <a href={`tel:${cleanTel(cms.contact.phonePL)}`} className="hover:text-white transition-colors">
                  {cms.contact.phonePL}
                </a>
                <a href={`mailto:${cms.contact.email}`} className="hover:text-white transition-colors">
                  {cms.contact.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 sm:gap-8">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm uppercase tracking-wider text-white hover:opacity-65 transition-opacity"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
