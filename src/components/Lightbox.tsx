import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';

export interface LightboxItem {
  src: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ items, index, onClose, onNavigate }) => {
  const { t } = useLanguage();
  const isOpen = index !== null && index >= 0 && index < items.length;

  useEffect(() => {
    if (!isOpen || index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, index, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.close}
            className="cursor-pointer fixed top-5 right-5 z-10 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/80 text-white hover:bg-white hover:text-black transition-colors"
          >
            <X size={22} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index - 1 + items.length) % items.length);
                }}
                aria-label={t.lightbox.prev}
                className="cursor-pointer fixed left-4 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center border border-white/25 bg-black/80 text-white hover:bg-white hover:text-black transition-colors"
              >
                <CaretLeft size={24} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index + 1) % items.length);
                }}
                aria-label={t.lightbox.next}
                className="cursor-pointer fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center border border-white/25 bg-black/80 text-white hover:bg-white hover:text-black transition-colors"
              >
                <CaretRight size={24} />
              </button>
            </>
          )}

          <div
            className="flex max-h-[88dvh] max-w-[90vw] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[index].src}
              alt={items[index].caption ?? `Photo ${index + 1}`}
              className="max-h-[80dvh] max-w-full object-contain select-none"
            />
            <div className="mt-3 flex items-center gap-4 text-xs sm:text-sm uppercase tracking-wider text-white/75">
              <span>
                {index + 1} / {items.length}
              </span>
              {items[index].caption && <span>— {items[index].caption}</span>}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
