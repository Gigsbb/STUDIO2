import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { createDefaultCmsData, mergeWithDefaults, type CmsData } from './types';

interface CmsContextValue {
  cms: CmsData;
  updatedAt: string | null;
  isLoaded: boolean;
  refreshCms: () => Promise<void>;
  setCmsLocal: (next: CmsData, updatedAt?: string | null) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cms, setCms] = useState<CmsData>(() => createDefaultCmsData());
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms', { cache: 'no-store' });
      if (!res.ok) return;
      const json = (await res.json()) as { data?: unknown; updatedAt?: string | null };
      if (json.data) {
        setCms(mergeWithDefaults(json.data));
      } else {
        setCms(createDefaultCmsData());
      }
      setUpdatedAt(json.updatedAt ?? null);
    } catch {
      // Offline / local vite dev without worker — gracefully keep defaults
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  const setCmsLocal = useCallback((next: CmsData, nextUpdatedAt?: string | null) => {
    setCms(next);
    if (nextUpdatedAt !== undefined) setUpdatedAt(nextUpdatedAt);
  }, []);

  const value = useMemo<CmsContextValue>(
    () => ({ cms, updatedAt, isLoaded, refreshCms, setCmsLocal }),
    [cms, updatedAt, isLoaded, refreshCms, setCmsLocal]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used within CmsProvider');
  return ctx;
}
