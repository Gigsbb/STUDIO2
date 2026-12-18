import React, { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
import type { Language, TranslationContent } from './translations';
import { useCms } from '../cms/CmsContext';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationContent;
}

const STORAGE_KEY = 'studiopat_lang';

function detectInitialLang(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pl' || saved === 'ka' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'pl';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { cms } = useCms();
  const [lang, setLangState] = useState<Language>(detectInitialLang);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const currentT = cms.translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = currentT.meta.title;
  }, [lang, currentT.meta.title]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: currentT,
    }),
    [lang, setLang, currentT]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
