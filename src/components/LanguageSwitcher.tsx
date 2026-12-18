import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';

const LANGS: { code: Language; label: string; name: string }[] = [
  { code: 'pl', label: 'PL', name: 'Polski' },
  { code: 'ka', label: 'ქარ', name: 'ქართული' },
  { code: 'en', label: 'EN', name: 'English' },
];

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ compact = false }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center border border-white/25 bg-black/80"
    >
      {LANGS.map((item, idx) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            aria-pressed={active}
            title={item.name}
            className={[
              'cursor-pointer font-semibold tracking-wider transition-colors duration-150 select-none',
              compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-[13px]',
              idx > 0 ? 'border-l border-white/20' : '',
              active
                ? 'bg-white text-black'
                : 'bg-transparent text-white/75 hover:bg-white/10 hover:text-white',
            ].join(' ')}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};
