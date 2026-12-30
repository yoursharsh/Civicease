import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CATALOG_BY_SLUG,
  areCatalogCategoriesPersisted,
  getCategoriesForSlugs,
  prefetchCatalogCategories,
} from '../data/catalog';
import type { CatalogCategoryId } from '../data/catalog/types';

export const PERSONAL_PACK_STORAGE_KEY = 'civicease-offline-pack-slugs-v1';

export type PersonalPackStatus = 'empty' | 'unsaved' | 'saving' | 'saved' | 'needs-refresh';

function sanitizeSelectedSlugs(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && CATALOG_BY_SLUG.has(item) && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function readStoredSlugs(): string[] {
  try {
    const raw = window.localStorage.getItem(PERSONAL_PACK_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeSelectedSlugs(JSON.parse(raw));
  } catch {
    return [];
  }
}

function writeStoredSlugs(slugs: readonly string[]): boolean {
  try {
    window.localStorage.setItem(PERSONAL_PACK_STORAGE_KEY, JSON.stringify(slugs));
    return true;
  } catch {
    return false;
  }
}

function areStringArraysEqual(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function usePersonalOfflinePack() {
  const { t } = useTranslation();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() => readStoredSlugs());
  const [status, setStatus] = useState<PersonalPackStatus>(() =>
    selectedSlugs.length === 0 ? 'empty' : 'unsaved',
  );
  const [progress, setProgress] = useState<{ loaded: number; total: number }>({
    loaded: 0,
    total: 0,
  });
  const [notice, setNotice] = useState<string | null>(null);
  const [cachedCategoryCount, setCachedCategoryCount] = useState<number>(0);

  const selectedCategories = useMemo<CatalogCategoryId[]>(
    () => getCategoriesForSlugs(selectedSlugs),
    [selectedSlugs],
  );

  // Refs for race-free async operation tracking (selection revisions, save IDs, verify IDs, mount state)
  const isMountedRef = useRef(true);
  const selectedSlugsRef = useRef<string[]>(selectedSlugs);
  const selectedCategoriesRef = useRef<CatalogCategoryId[]>(selectedCategories);
  const selectionRevisionRef = useRef(0);
  const saveSeqRef = useRef(0);
  const activeSaveIdRef = useRef<number | null>(null);
  const verifySeqRef = useRef(0);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    selectedSlugsRef.current = selectedSlugs;
    selectedCategoriesRef.current = selectedCategories;
  }, [selectedSlugs, selectedCategories]);

  const verifyCurrentSelection = useCallback(async () => {
    if (!isMountedRef.current) return;
    // Never interrupt an active save operation with a background revalidation
    if (activeSaveIdRef.current !== null) return;

    const capturedRevision = selectionRevisionRef.current;
    const categories = selectedCategoriesRef.current;
    const verifyId = ++verifySeqRef.current;

    const isCurrentVerify = () =>
      isMountedRef.current &&
      selectionRevisionRef.current === capturedRevision &&
      verifySeqRef.current === verifyId &&
      activeSaveIdRef.current === null;

    if (categories.length === 0) {
      setStatus('empty');
      setCachedCategoryCount(0);
      setNotice((prev) => (prev === t('offlinePack.cacheUnavailable') ? null : prev));
      return;
    }

    try {
      const check = await areCatalogCategoriesPersisted(categories);
      if (!isCurrentVerify()) {
        return;
      }

      if (check.reason === 'cache-unavailable') {
        setCachedCategoryCount(0);
        setStatus('unsaved');
        setNotice(t('offlinePack.cacheUnavailable'));
        return;
      }

      setNotice((prev) => (prev === t('offlinePack.cacheUnavailable') ? null : prev));
      setCachedCategoryCount(check.cachedCategories.length);
      if (check.persisted) {
        setStatus('saved');
      } else if (check.cachedCategories.length > 0) {
        setStatus('needs-refresh');
      } else {
        setStatus('unsaved');
      }
    } catch {
      if (!isCurrentVerify()) {
        return;
      }
      setCachedCategoryCount(0);
      setStatus('unsaved');
      setNotice(t('offlinePack.cacheUnavailable'));
    }
  }, [t]);

  // Revalidate CacheStorage presence on selection change, browser online events, and full-pack completion
  useEffect(() => {
    const timerId = window.setTimeout(() => {
      void verifyCurrentSelection();
    }, 0);

    const onRevalidate = () => {
      void verifyCurrentSelection();
    };
    window.addEventListener('online', onRevalidate);
    window.addEventListener('civicease-catalog-cache-updated', onRevalidate);
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('online', onRevalidate);
      window.removeEventListener('civicease-catalog-cache-updated', onRevalidate);
    };
  }, [selectedCategories, verifyCurrentSelection]);

  const updateSelection = useCallback(
    (updater: (prev: string[]) => string[]) => {
      const nextSlugs = sanitizeSelectedSlugs(updater(selectedSlugsRef.current));
      if (areStringArraysEqual(nextSlugs, selectedSlugsRef.current)) {
        return;
      }

      const nextCategories = getCategoriesForSlugs(nextSlugs);
      selectedSlugsRef.current = nextSlugs;
      selectedCategoriesRef.current = nextCategories;

      // Invalidate any in-flight saves or verifications tied to the previous selection
      selectionRevisionRef.current += 1;
      verifySeqRef.current += 1;
      if (activeSaveIdRef.current !== null) {
        activeSaveIdRef.current = null;
        saveSeqRef.current += 1;
      }

      const savedOk = writeStoredSlugs(nextSlugs);
      setNotice(savedOk ? null : t('offlinePack.storageWarning'));
      setSelectedSlugs(nextSlugs);
      setProgress({ loaded: 0, total: nextCategories.length });
      setCachedCategoryCount(0);
      // Immediately clear any obsolete 'saved' status before async CacheStorage revalidation completes
      setStatus(nextCategories.length === 0 ? 'empty' : 'unsaved');
    },
    [t],
  );

  const toggleSlug = useCallback(
    (slug: string) => {
      updateSelection((prev) =>
        prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
      );
    },
    [updateSelection],
  );

  const removeSlug = useCallback(
    (slug: string) => {
      updateSelection((prev) => prev.filter((item) => item !== slug));
    },
    [updateSelection],
  );

  const applyPinnedSlugs = useCallback(
    (pinnedSlugs: readonly string[]) => {
      updateSelection((prev) => [...prev, ...pinnedSlugs]);
    },
    [updateSelection],
  );

  const clearSelection = useCallback(() => {
    updateSelection(() => []);
  }, [updateSelection]);

  const saveSelectedOffline = useCallback(async () => {
    const categories = selectedCategoriesRef.current;
    const capturedRevision = selectionRevisionRef.current;

    setNotice(null);
    if (categories.length === 0) {
      setStatus('empty');
      setCachedCategoryCount(0);
      return;
    }

    const saveId = ++saveSeqRef.current;
    activeSaveIdRef.current = saveId;
    // Invalidate any older in-flight CacheStorage verification
    verifySeqRef.current += 1;

    const isCurrentSave = () =>
      isMountedRef.current &&
      activeSaveIdRef.current === saveId &&
      selectionRevisionRef.current === capturedRevision;

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      try {
        const check = await areCatalogCategoriesPersisted(categories);
        if (!isCurrentSave()) return;
        activeSaveIdRef.current = null;
        setCachedCategoryCount(check.cachedCategories.length);
        if (check.persisted) {
          setStatus('saved');
          return;
        }
        setStatus(check.cachedCategories.length > 0 ? 'needs-refresh' : 'unsaved');
        setNotice(
          check.reason === 'cache-unavailable'
            ? t('offlinePack.cacheUnavailable')
            : t('offlinePack.connectToSave'),
        );
      } catch {
        if (!isCurrentSave()) return;
        activeSaveIdRef.current = null;
        setCachedCategoryCount(0);
        setStatus('unsaved');
        setNotice(t('offlinePack.cacheUnavailable'));
      }
      return;
    }

    setStatus('saving');
    setProgress({ loaded: 0, total: categories.length });
    try {
      const result = await prefetchCatalogCategories(categories, (loaded, total) => {
        if (isCurrentSave()) {
          setProgress({ loaded, total });
        }
      });

      if (!isCurrentSave()) {
        // The underlying CacheStorage may now include newly written categories; revalidate ONLY
        // if selection changed and no newer save is actively running.
        if (
          isMountedRef.current &&
          activeSaveIdRef.current === null &&
          selectionRevisionRef.current !== capturedRevision &&
          selectedCategoriesRef.current.length > 0
        ) {
          void verifyCurrentSelection();
        }
        return;
      }

      activeSaveIdRef.current = null;
      setCachedCategoryCount(result.cachedCount);
      if (result.persisted && result.cachedCount === categories.length) {
        setStatus('saved');
      } else {
        setStatus(result.cachedCount > 0 ? 'needs-refresh' : 'unsaved');
        setNotice(
          result.reason === 'offline'
            ? t('offlinePack.connectToSave')
            : result.reason === 'cache-unavailable'
              ? t('offlinePack.cacheUnavailable')
              : t('offlinePack.incompleteNotice'),
        );
      }
    } catch {
      if (!isCurrentSave()) {
        return;
      }
      activeSaveIdRef.current = null;
      setCachedCategoryCount(0);
      setStatus('unsaved');
      setNotice(t('offlinePack.saveFailed'));
    }
  }, [t, verifyCurrentSelection]);

  return {
    selectedSlugs,
    selectedCategories,
    cachedCategoryCount,
    status,
    progress,
    notice,
    toggleSlug,
    removeSlug,
    applyPinnedSlugs,
    clearSelection,
    saveSelectedOffline,
    refreshAvailability: verifyCurrentSelection,
  };
}
