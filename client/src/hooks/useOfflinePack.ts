import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  TOTAL_CATALOG_CATEGORIES,
  isCatalogPackPersisted,
  prefetchAllCatalogChunks,
} from '../data/catalog';

export function useOfflinePack() {
  const { t } = useTranslation();
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [progress, setProgress] = useState<{ loaded: number; total: number }>({
    loaded: 0,
    total: TOTAL_CATALOG_CATEGORIES,
  });
  const [notice, setNotice] = useState<string | null>(null);

  const isMountedRef = useRef(true);
  const verifySeqRef = useRef(0);
  const saveSeqRef = useRef(0);
  const activeSaveIdRef = useRef<number | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const verifyPersisted = useCallback(async () => {
    if (!isMountedRef.current || activeSaveIdRef.current !== null) return;
    const verifyId = ++verifySeqRef.current;

    const isCurrentVerify = () =>
      isMountedRef.current &&
      verifySeqRef.current === verifyId &&
      activeSaveIdRef.current === null;

    try {
      const persisted = await isCatalogPackPersisted();
      if (!isCurrentVerify()) return;
      setState(persisted ? 'saved' : 'idle');
      if (persisted) {
        setNotice((prev) =>
          prev === t('directory.offlinePackSessionOnly') ||
          prev === t('directory.offlinePackNeedOnline')
            ? null
            : prev,
        );
      }
    } catch {
      if (!isCurrentVerify()) return;
      setState('idle');
    }
  }, [t]);

  // Revalidate persistent CacheStorage on startup, online events, and full-pack completion
  useEffect(() => {
    const timerId = window.setTimeout(() => {
      void verifyPersisted();
    }, 0);
    const onRevalidate = () => {
      void verifyPersisted();
    };
    window.addEventListener('online', onRevalidate);
    window.addEventListener('civicease-catalog-cache-updated', onRevalidate);
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('online', onRevalidate);
      window.removeEventListener('civicease-catalog-cache-updated', onRevalidate);
    };
  }, [verifyPersisted]);

  const saveAllOffline = useCallback(async () => {
    setNotice(null);
    const saveId = ++saveSeqRef.current;
    activeSaveIdRef.current = saveId;
    verifySeqRef.current += 1;

    const isCurrentSave = () =>
      isMountedRef.current && activeSaveIdRef.current === saveId;

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      try {
        const persisted = await isCatalogPackPersisted();
        if (!isCurrentSave()) return;
        activeSaveIdRef.current = null;
        if (persisted) {
          setState('saved');
          return;
        }
        setState('idle');
        setNotice(t('directory.offlinePackNeedOnline'));
      } catch {
        if (!isCurrentSave()) return;
        activeSaveIdRef.current = null;
        setState('idle');
        setNotice(t('directory.offlinePackSessionOnly'));
      }
      return;
    }

    setState('saving');
    setProgress({ loaded: 0, total: TOTAL_CATALOG_CATEGORIES });
    try {
      const result = await prefetchAllCatalogChunks((loaded, total) => {
        if (isCurrentSave()) {
          setProgress({ loaded, total });
        }
      });
      if (!isCurrentSave()) return;
      activeSaveIdRef.current = null;
      if (result.persisted) {
        setState('saved');
      } else {
        setState('idle');
        setNotice(
          result.reason === 'offline'
            ? t('directory.offlinePackNeedOnline')
            : t('directory.offlinePackSessionOnly'),
        );
      }
    } catch {
      if (!isCurrentSave()) return;
      activeSaveIdRef.current = null;
      setState('idle');
      setNotice(t('directory.offlinePackFailed'));
    }
  }, [t]);

  return {
    state,
    progress,
    notice,
    saveAllOffline,
    refreshAvailability: verifyPersisted,
  };
}
