import { useEffect, useState } from 'react';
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

  // Revalidate persistent CacheStorage on startup so browser cache eviction resets honestly
  useEffect(() => {
    let cancelled = false;
    void isCatalogPackPersisted().then((persisted) => {
      if (!cancelled) {
        setState(persisted ? 'saved' : 'idle');
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const saveAllOffline = async () => {
    setNotice(null);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      const persisted = await isCatalogPackPersisted();
      if (persisted) {
        setState('saved');
        return;
      }
      setState('idle');
      setNotice(t('directory.offlinePackNeedOnline'));
      return;
    }

    setState('saving');
    setProgress({ loaded: 0, total: TOTAL_CATALOG_CATEGORIES });
    try {
      const result = await prefetchAllCatalogChunks((loaded, total) => {
        setProgress({ loaded, total });
      });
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
      setState('idle');
      setNotice(t('directory.offlinePackFailed'));
    }
  };

  return {
    state,
    progress,
    notice,
    saveAllOffline,
  };
}
