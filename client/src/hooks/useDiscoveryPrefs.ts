import { useCallback, useEffect, useState } from 'react';
import { CATALOG_BY_SLUG } from '../data/catalog';

const DISCOVERY_STORAGE_KEY = 'civicease-discovery-v1';
const MAX_RECENT_SERVICES = 3;

export interface DiscoveryPrefsState {
  pinnedSlugs: string[];
  recentSlugs: string[];
}

function sanitizeSlugs(raw: unknown, maxLen?: number): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string' || !CATALOG_BY_SLUG.has(item) || seen.has(item)) continue;
    seen.add(item);
    out.push(item);
    if (maxLen && out.length >= maxLen) break;
  }
  return out;
}

export function readDiscoveryPrefs(): DiscoveryPrefsState {
  try {
    const raw = localStorage.getItem(DISCOVERY_STORAGE_KEY);
    if (!raw) return { pinnedSlugs: [], recentSlugs: [] };
    const parsed = JSON.parse(raw) as Partial<DiscoveryPrefsState>;
    return {
      pinnedSlugs: sanitizeSlugs(parsed.pinnedSlugs),
      recentSlugs: sanitizeSlugs(parsed.recentSlugs, MAX_RECENT_SERVICES),
    };
  } catch {
    return { pinnedSlugs: [], recentSlugs: [] };
  }
}

function writeDiscoveryPrefs(next: DiscoveryPrefsState): void {
  try {
    localStorage.setItem(DISCOVERY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

export function recordRecentServiceVisit(slug: string): DiscoveryPrefsState {
  const current = readDiscoveryPrefs();
  if (!CATALOG_BY_SLUG.has(slug)) return current;
  const nextRecent = [slug, ...current.recentSlugs.filter((s) => s !== slug)].slice(
    0,
    MAX_RECENT_SERVICES,
  );
  const next: DiscoveryPrefsState = {
    pinnedSlugs: current.pinnedSlugs,
    recentSlugs: nextRecent,
  };
  writeDiscoveryPrefs(next);
  return next;
}

export function togglePinnedServiceSlug(slug: string): DiscoveryPrefsState {
  const current = readDiscoveryPrefs();
  if (!CATALOG_BY_SLUG.has(slug)) return current;
  const exists = current.pinnedSlugs.includes(slug);
  const nextPinned = exists
    ? current.pinnedSlugs.filter((s) => s !== slug)
    : [slug, ...current.pinnedSlugs];
  const next: DiscoveryPrefsState = {
    pinnedSlugs: nextPinned,
    recentSlugs: current.recentSlugs,
  };
  writeDiscoveryPrefs(next);
  return next;
}

export function useDiscoveryPrefs() {
  const [prefs, setPrefs] = useState<DiscoveryPrefsState>(() => readDiscoveryPrefs());

  useEffect(() => {
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === DISCOVERY_STORAGE_KEY) {
        setPrefs(readDiscoveryPrefs());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const togglePin = useCallback((slug: string) => {
    setPrefs(togglePinnedServiceSlug(slug));
  }, []);

  const isPinned = useCallback(
    (slug: string) => prefs.pinnedSlugs.includes(slug),
    [prefs.pinnedSlugs],
  );

  return {
    pinnedSlugs: prefs.pinnedSlugs,
    recentSlugs: prefs.recentSlugs,
    togglePin,
    isPinned,
  };
}
