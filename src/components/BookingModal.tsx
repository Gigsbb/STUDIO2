import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from '@phosphor-icons/react';
import { useBooking } from '../context/BookingContext';
import { useLanguage } from '../i18n/LanguageContext';
import { BookingForm } from './BookingForm';

export const BookingModal: React.FC = () => {
  const { isOpen, defaultService, closeBooking } = useBooking();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeBooking]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={closeBooking}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-white/20 bg-black p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {t.booking.sectionEyebrow}
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 text-2xl sm:text-3xl font-normal uppercase tracking-wide text-white"
                >
                  {t.booking.title}
                </h2>
                <p className="mt-2 text-sm text-white/75 leading-relaxed max-w-xl">
                  {t.booking.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label={t.nav.close}
                className="cursor-pointer flex h-11 w-11 shrink-0 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors"
              >
                <X size={20} weight="regular" />
              </button>
            </div>

            <BookingForm initialService={defaultService} compact onSuccessClose={closeBooking} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
