import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n';
import { switchLanguage } from '../i18n';
import {
  CATALOG_CACHE_NAME,
  CATALOG_MANIFEST_META_NAME,
  areCatalogCategoriesPersisted,
  getCategoriesForSlugs,
  isCatalogPackPersisted,
  prefetchAllCatalogChunks,
  prefetchCatalogCategories,
} from '../data/catalog';
import { CATALOG_CATEGORIES } from '../data/catalog/types';
import { useOfflinePack } from '../hooks/useOfflinePack';
import { usePersonalOfflinePack } from '../hooks/usePersonalOfflinePack';
import { ServicesDirectory } from '../pages/ServicesDirectory';

interface Deferred<T = void> {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (err: unknown) => void;
}

function createDeferred<T = void>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (err: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const BUILD_V1_URLS = CATALOG_CATEGORIES.map(
  (cat, idx) => `/assets/catalog-${cat}-V10000${idx + 1}.js`,
);
const BUILD_V2_URLS = CATALOG_CATEGORIES.map(
  (cat, idx) => `/assets/catalog-${cat}-V20000${idx + 1}.js`,
);

function setManifest(urls: readonly string[]) {
  document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`)?.remove();
  const meta = document.createElement('meta');
  meta.setAttribute('name', CATALOG_MANIFEST_META_NAME);
  meta.setAttribute('content', urls.join(','));
  document.head.appendChild(meta);
}

function installMockCaches(options?: {
  failOnUrlSubstring?: string;
  deferOnUrlSubstring?: string;
}) {
  const store = new Map<string, Set<string>>();
  const deferredAdds: Array<{ url: string; deferred: Deferred<void> }> = [];
  const addSpy = vi.fn(async (url: string) => {
    if (options?.deferOnUrlSubstring && url.includes(options.deferOnUrlSubstring)) {
      const deferred = createDeferred<void>();
      deferredAdds.push({ url, deferred });
      await deferred.promise;
    }
    if (options?.failOnUrlSubstring && url.includes(options.failOnUrlSubstring)) {
      throw new TypeError('Simulated network interruption');
    }
    const bucket = store.get(CATALOG_CACHE_NAME) ?? new Set<string>();
    store.set(CATALOG_CACHE_NAME, bucket);
    bucket.add(new URL(url, window.location.origin).toString());
  });
  const deleteKeySpy = vi.fn(async (req: string | { url: string }) => {
    const bucket = store.get(CATALOG_CACHE_NAME);
    if (!bucket) return false;
    const target = typeof req === 'string' ? req : req.url;
    return bucket.delete(target);
  });

  const mockCaches = {
    has: vi.fn(async (name: string) => store.has(name)),
    open: vi.fn(async (name: string) => {
      if (!store.has(name)) store.set(name, new Set<string>());
      const bucket = store.get(name)!;
      return {
        keys: vi.fn(async () => Array.from(bucket).map((url) => ({ url }))),
        add: addSpy,
        delete: deleteKeySpy,
      };
    }),
    delete: vi.fn(async (name: string) => store.delete(name)),
  };

  Object.defineProperty(window, 'caches', {
    value: mockCaches,
    configurable: true,
    writable: true,
  });

  return { store, addSpy, deleteKeySpy, mockCaches, deferredAdds };
}

describe('Phase D Group D4 — FUN-06 Personal Offline Travel Pack', () => {
  beforeEach(async () => {
    localStorage.clear();
    await switchLanguage('en');
    setManifest(BUILD_V1_URLS);
    Object.defineProperty(window.navigator, 'onLine', { value: true, configurable: true });
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    delete (window as { caches?: unknown }).caches;
    document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`)?.remove();
    Object.defineProperty(window.navigator, 'onLine', { value: true, configurable: true });
  });

  it('deduplicates categories for multiple guides, never triggers full-pack status for a subset, preserves shared caches, and handles eviction & manifest updates', async () => {
    const { store, addSpy, deleteKeySpy, mockCaches } = installMockCaches();

    // 1. Empty selection
    expect(getCategoriesForSlugs([])).toEqual([]);
    const emptyCheck = await areCatalogCategoriesPersisted([]);
    expect(emptyCheck.persisted).toBe(false);
    expect(emptyCheck.reason).toBe('empty');

    // 2. Three guides in the same category ('identity') deduplicate to 1 category download
    const sameCat = getCategoriesForSlugs(['indian-passport', 'pan-card', 'voter-id-card']);
    expect(sameCat).toEqual(['identity']);
    const sameRes = await prefetchCatalogCategories(sameCat);
    expect(sameRes).toEqual({ persisted: true, cachedCount: 1, total: 1 });
    expect(addSpy).toHaveBeenCalledTimes(1);

    // Partial pack MUST NOT mark full 50-guide pack as persisted
    expect(await isCatalogPackPersisted()).toBe(false);

    // 3. Adding a second category ('meeseva') downloads ONLY the missing category (preserves 'identity')
    const twoCats = getCategoriesForSlugs(['indian-passport', 'telangana-income-certificate']);
    expect(twoCats).toEqual(['identity', 'meeseva']);
    const twoRes = await prefetchCatalogCategories(twoCats);
    expect(twoRes).toEqual({ persisted: true, cachedCount: 2, total: 2 });
    expect(addSpy).toHaveBeenCalledTimes(2); // Only 1 new add!
    expect(deleteKeySpy).not.toHaveBeenCalled();

    // 4. Full 50-guide pack still works and stays valid when subset changes
    const fullRes = await prefetchAllCatalogChunks();
    expect(fullRes).toEqual({ persisted: true, cachedCount: 8, total: 8 });
    expect(await isCatalogPackPersisted()).toBe(true);

    // 5. Updated build manifest invalidates outdated availability immediately
    setManifest(BUILD_V2_URLS);
    const outdatedCheck = await areCatalogCategoriesPersisted(['identity', 'meeseva']);
    expect(outdatedCheck.persisted).toBe(false);
    expect(outdatedCheck.missingCategories).toEqual(['identity', 'meeseva']);

    // 6. Cache eviction resets persisted status
    setManifest(BUILD_V1_URLS);
    await mockCaches.delete(CATALOG_CACHE_NAME);
    expect((await areCatalogCategoriesPersisted(['identity'])).persisted).toBe(false);
    expect(store.size).toBe(0);
  });

  it('handles interrupted downloads and unsupported CacheStorage truthfully without false success', async () => {
    // 1. Interrupted download (meeseva fails)
    installMockCaches({ failOnUrlSubstring: 'catalog-meeseva' });
    const partialRes = await prefetchCatalogCategories(['identity', 'meeseva']);
    expect(partialRes).toEqual({
      persisted: false,
      cachedCount: 1,
      total: 2,
      reason: 'incomplete',
    });

    // 2. Unsupported CacheStorage
    delete (window as { caches?: unknown }).caches;
    const unsupportedRes = await prefetchCatalogCategories(['identity']);
    expect(unsupportedRes).toEqual({
      persisted: false,
      cachedCount: 0,
      total: 1,
      reason: 'cache-unavailable',
    });
  });

  it('lets citizens select guides in ServicesDirectory modal, shows transparent category bundle note, saves offline without marking full pack saved, and supports Telugu', async () => {
    installMockCaches();

    render(
      <MemoryRouter initialEntries={['/services']}>
        <ServicesDirectory />
      </MemoryRouter>,
    );

    // Open My offline guides modal
    fireEvent.click(screen.getByRole('button', { name: /My offline guides/i }));
    expect(screen.getByRole('dialog', { name: /My offline guides/i })).toBeInTheDocument();

    // Save button disabled when 0 selected
    expect(screen.getByRole('button', { name: /Save for offline use/i })).toBeDisabled();

    // Select Indian Passport (identity), PAN Card (identity), and Income Certificate (meeseva)
    fireEvent.click(screen.getByRole('checkbox', { name: /Indian Passport/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /PAN Card/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Income Certificate — Telangana MeeSeva/i }));

    expect(screen.getByText('3 guides selected')).toBeInTheDocument();
    expect(screen.getByText(/Downloads 2 of 8 category bundles/i)).toBeInTheDocument();

    // Save for offline use -> confirms Available offline while full-pack CTA stays unsaved
    fireEvent.click(screen.getByRole('button', { name: /Save for offline use/i }));
    await waitFor(() => {
      expect(screen.getByText('Available offline')).toBeInTheDocument();
    });
    expect(
      screen.queryByRole('button', { name: /All 50 guides saved offline/i }),
    ).not.toBeInTheDocument();

    // Removing PAN Card preserves shared 'identity' cache -> still Available offline!
    fireEvent.click(screen.getByRole('button', { name: /Remove PAN Card/i }));
    expect(screen.getByText('2 guides selected')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('Available offline')).toBeInTheDocument();
    });

    // Switch to Telugu cleanly
    await switchLanguage('te');
    expect(await screen.findByText('ఆఫ్‌లైన్‌లో సిద్ధం')).toBeInTheDocument();
  });

  it('R01 (D1-01): does NOT mark A+B as saved when B is added while saving A and A subsequently resolves', async () => {
    const { deferredAdds } = installMockCaches({ deferOnUrlSubstring: 'catalog-identity' });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    // 1. Select guide from category A ('identity')
    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => {
      expect(latest.selectedCategories).toEqual(['identity']);
      expect(latest.status).toBe('unsaved');
    });

    // 2. Start saving category A and deliberately leave its cache.add pending
    let savePromise!: Promise<void>;
    act(() => {
      savePromise = latest.saveSelectedOffline();
    });
    await waitFor(() => {
      expect(latest.status).toBe('saving');
      expect(deferredAdds).toHaveLength(1);
    });

    // 3. While category A is still saving, add guide from category B ('meeseva')
    act(() => {
      latest.toggleSlug('telangana-income-certificate');
    });
    expect(latest.selectedCategories).toEqual(['identity', 'meeseva']);

    // 4. Resolve original category A save -> ONLY 'identity' is persisted, NOT 'meeseva'
    await act(async () => {
      deferredAdds[0].deferred.resolve();
      await savePromise;
    });

    // 5. A+B MUST NOT be reported as saved
    await waitFor(() => {
      expect(latest.selectedCategories).toEqual(['identity', 'meeseva']);
      expect(latest.cachedCategoryCount).toBe(1);
      expect(latest.status).toBe('needs-refresh');
    });
    expect(latest.status).not.toBe('saved');
  });

  it('R02: keeps selection empty when selection is cleared while saving A and A subsequently resolves', async () => {
    const { deferredAdds } = installMockCaches({ deferOnUrlSubstring: 'catalog-identity' });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(latest.status).toBe('unsaved'));

    let savePromise!: Promise<void>;
    act(() => {
      savePromise = latest.saveSelectedOffline();
    });
    await waitFor(() => {
      expect(latest.status).toBe('saving');
      expect(deferredAdds).toHaveLength(1);
    });

    act(() => {
      latest.clearSelection();
    });
    expect(latest.selectedSlugs).toEqual([]);
    expect(latest.selectedCategories).toEqual([]);
    expect(latest.status).toBe('empty');

    await act(async () => {
      deferredAdds[0].deferred.resolve();
      await savePromise;
    });

    expect(latest.selectedSlugs).toEqual([]);
    expect(latest.selectedCategories).toEqual([]);
    expect(latest.status).toBe('empty');
    expect(latest.cachedCategoryCount).toBe(0);
  });

  it('R03: reflects truthful status for remaining category A when B is removed during A+B save', async () => {
    // 'identity' caches immediately, 'meeseva' is deferred
    const { deferredAdds } = installMockCaches({ deferOnUrlSubstring: 'catalog-meeseva' });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    act(() => {
      latest.toggleSlug('indian-passport');
      latest.toggleSlug('telangana-income-certificate');
    });
    await waitFor(() => expect(latest.selectedCategories).toEqual(['identity', 'meeseva']));

    let savePromise!: Promise<void>;
    act(() => {
      savePromise = latest.saveSelectedOffline();
    });
    await waitFor(() => {
      expect(latest.status).toBe('saving');
      expect(deferredAdds).toHaveLength(1);
    });

    // Remove B while A+B save is still waiting on B
    act(() => {
      latest.removeSlug('telangana-income-certificate');
    });
    expect(latest.selectedCategories).toEqual(['identity']);

    // Resolve old save -> 'identity' IS verified in CacheStorage, so current selection [A] is truthfully saved
    await act(async () => {
      deferredAdds[0].deferred.resolve();
      await savePromise;
    });

    await waitFor(() => {
      expect(latest.selectedCategories).toEqual(['identity']);
      expect(latest.cachedCategoryCount).toBe(1);
      expect(latest.status).toBe('saved');
    });
  });

  it('R04: prevents an older slower save from overwriting a newer completed save', async () => {
    const firstSave = createDeferred<{
      persisted: boolean;
      cachedCount: number;
      total: number;
      reason?: 'incomplete';
    }>();
    const secondSave = createDeferred<{
      persisted: boolean;
      cachedCount: number;
      total: number;
    }>();

    const { store } = installMockCaches();
    const catalogMod = await import('../data/catalog');
    const prefetchSpy = vi
      .spyOn(catalogMod, 'prefetchCatalogCategories')
      .mockImplementationOnce(() => firstSave.promise)
      .mockImplementationOnce(async (cats) => {
        const bucket = new Set(
          cats.map((c) => {
            const idx = CATALOG_CATEGORIES.indexOf(c);
            return new URL(BUILD_V1_URLS[idx], window.location.origin).toString();
          }),
        );
        store.set(CATALOG_CACHE_NAME, bucket);
        return secondSave.promise;
      });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(latest.status).toBe('unsaved'));

    // Start older save #1 (identity only)
    let save1!: Promise<void>;
    act(() => {
      save1 = latest.saveSelectedOffline();
    });
    await waitFor(() => expect(latest.status).toBe('saving'));

    // Add meeseva and start newer save #2 (identity + meeseva)
    act(() => {
      latest.toggleSlug('telangana-income-certificate');
    });
    let save2!: Promise<void>;
    act(() => {
      save2 = latest.saveSelectedOffline();
    });
    await waitFor(() => expect(prefetchSpy).toHaveBeenCalledTimes(2));

    // Newer save #2 finishes FIRST and succeeds for both categories
    await act(async () => {
      secondSave.resolve({ persisted: true, cachedCount: 2, total: 2 });
      await save2;
    });
    expect(latest.status).toBe('saved');
    expect(latest.cachedCategoryCount).toBe(2);

    // Older save #1 finishes AFTER save #2 with an incomplete result -> MUST NOT downgrade or add notice
    await act(async () => {
      firstSave.resolve({ persisted: false, cachedCount: 0, total: 1, reason: 'incomplete' });
      await save1;
    });

    expect(latest.status).toBe('saved');
    expect(latest.cachedCategoryCount).toBe(2);
    expect(latest.notice).toBeNull();
  });

  it('R05: latest selection cache verification wins when an older verification resolves out of order', async () => {
    const firstVerify = createDeferred<{
      persisted: boolean;
      cachedCategories: typeof CATALOG_CATEGORIES[number][];
      missingCategories: typeof CATALOG_CATEGORIES[number][];
    }>();
    const secondVerify = createDeferred<{
      persisted: boolean;
      cachedCategories: typeof CATALOG_CATEGORIES[number][];
      missingCategories: typeof CATALOG_CATEGORIES[number][];
    }>();

    installMockCaches();
    const catalogMod = await import('../data/catalog');
    const verifySpy = vi
      .spyOn(catalogMod, 'areCatalogCategoriesPersisted')
      .mockImplementationOnce(() => firstVerify.promise)
      .mockImplementationOnce(() => secondVerify.promise);

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(verifySpy).toHaveBeenCalledTimes(1));

    // Change selection before verification #1 resolves -> verification #2 starts
    act(() => {
      latest.toggleSlug('telangana-income-certificate');
    });
    await waitFor(() => expect(verifySpy).toHaveBeenCalledTimes(2));

    // Verification #2 resolves FIRST as partial (1 of 2)
    await act(async () => {
      secondVerify.resolve({
        persisted: false,
        cachedCategories: ['identity'],
        missingCategories: ['meeseva'],
      });
      await Promise.resolve();
    });
    expect(latest.status).toBe('needs-refresh');
    expect(latest.cachedCategoryCount).toBe(1);

    // Older verification #1 resolves AFTER #2 claiming persisted: true -> MUST be discarded
    await act(async () => {
      firstVerify.resolve({
        persisted: true,
        cachedCategories: ['identity'],
        missingCategories: [],
      });
      await Promise.resolve();
    });
    expect(latest.status).toBe('needs-refresh');
    expect(latest.cachedCategoryCount).toBe(1);
  });

  it('R06: browser online event during active save does not interrupt saving status or publish premature state', async () => {
    const { deferredAdds } = installMockCaches({ deferOnUrlSubstring: 'catalog-identity' });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(latest.status).toBe('unsaved'));

    let savePromise!: Promise<void>;
    act(() => {
      savePromise = latest.saveSelectedOffline();
    });
    await waitFor(() => {
      expect(latest.status).toBe('saving');
      expect(deferredAdds).toHaveLength(1);
    });

    // Fire browser online event mid-save -> must remain 'saving'
    await act(async () => {
      window.dispatchEvent(new Event('online'));
      await Promise.resolve();
    });
    expect(latest.status).toBe('saving');

    // Finish save -> transitions cleanly to 'saved'
    await act(async () => {
      deferredAdds[0].deferred.resolve();
      await savePromise;
    });
    expect(latest.status).toBe('saved');
    expect(latest.cachedCategoryCount).toBe(1);
  });

  it('R08 & R11: partial persistence renders Needs refreshing (not Available offline), and cache eviction downgrades saved status on revalidation', async () => {
    const { store, mockCaches } = installMockCaches();
    // Pre-populate ONLY 'identity' in CacheStorage, NOT 'meeseva'
    store.set(
      CATALOG_CACHE_NAME,
      new Set([new URL(BUILD_V1_URLS[0], window.location.origin).toString()]),
    );

    render(
      <MemoryRouter initialEntries={['/services']}>
        <ServicesDirectory />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /My offline guides/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Indian Passport/i }));
    await waitFor(() => expect(screen.getByText('Available offline')).toBeInTheDocument());

    // Adding uncached category 'meeseva' immediately clears obsolete 'Available offline' and settles on 'Needs refreshing'
    fireEvent.click(
      screen.getByRole('checkbox', { name: /Income Certificate — Telangana MeeSeva/i }),
    );
    expect(screen.queryByText('Available offline')).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Needs refreshing')).toBeInTheDocument());

    // Remove uncached guide -> back to saved for 'identity', then evict CacheStorage and fire online revalidation
    fireEvent.click(screen.getByRole('button', { name: /Remove Income Certificate/i }));
    await waitFor(() => expect(screen.getByText('Available offline')).toBeInTheDocument());

    await mockCaches.delete(CATALOG_CACHE_NAME);
    act(() => {
      window.dispatchEvent(new Event('online'));
    });
    await waitFor(() => {
      expect(screen.queryByText('Available offline')).not.toBeInTheDocument();
    });
  });

  it('R09: stale save rejection after selection changes does not overwrite newer valid saved status or notice', async () => {
    const failingSave = createDeferred<never>();
    const { store } = installMockCaches();
    // Pre-cache 'meeseva' so switching selection to 'meeseva' alone becomes validly saved
    store.set(
      CATALOG_CACHE_NAME,
      new Set([new URL(BUILD_V1_URLS[1], window.location.origin).toString()]),
    );

    const catalogMod = await import('../data/catalog');
    vi.spyOn(catalogMod, 'prefetchCatalogCategories').mockImplementationOnce(
      () => failingSave.promise,
    );

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);

    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(latest.status).toBe('unsaved'));

    let savePromise!: Promise<void>;
    act(() => {
      savePromise = latest.saveSelectedOffline();
    });
    await waitFor(() => expect(latest.status).toBe('saving'));

    // Change selection to already-cached 'meeseva' guide
    act(() => {
      latest.removeSlug('indian-passport');
      latest.toggleSlug('telangana-income-certificate');
    });
    await waitFor(() => expect(latest.status).toBe('saved'));

    // Now reject the obsolete 'identity' save -> MUST NOT downgrade 'saved' or set error notice
    await act(async () => {
      failingSave.reject(new Error('Obsolete network failure'));
      await savePromise;
    });

    expect(latest.status).toBe('saved');
    expect(latest.notice).toBeNull();
  });

  it('R10 & R15: disables selection-mutating modal controls while saving, stays coherent across close/reopen, and localizes in Telugu', async () => {
    const { deferredAdds } = installMockCaches({ deferOnUrlSubstring: 'catalog-identity' });

    render(
      <MemoryRouter initialEntries={['/services']}>
        <ServicesDirectory />
      </MemoryRouter>,
    );

    // Open modal & select guide A
    fireEvent.click(screen.getByRole('button', { name: /My offline guides/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Indian Passport/i }));

    // Start saving -> all selection-mutating controls disable while saving
    fireEvent.click(screen.getByRole('button', { name: /Save for offline use/i }));
    await waitFor(() => expect(deferredAdds).toHaveLength(1));

    expect(screen.getByRole('checkbox', { name: /Income Certificate — Telangana MeeSeva/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Remove Indian Passport/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Clear selection/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Or save all 50 guides offline/i })).toBeDisabled();

    // Close modal with Escape during active save, then reopen -> saving state stays coherent
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /My offline guides/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /Income Certificate — Telangana MeeSeva/i })).toBeDisabled();

    // Complete save -> controls re-enable and Available offline renders cleanly in EN & TE
    await act(async () => {
      deferredAdds[0].deferred.resolve();
      await Promise.resolve();
    });
    await waitFor(() => expect(screen.getByText('Available offline')).toBeInTheDocument());
    expect(
      screen.getByRole('checkbox', { name: /Income Certificate — Telangana MeeSeva/i }),
    ).toBeEnabled();

    await switchLanguage('te');
    expect(await screen.findByText('ఆఫ్‌లైన్‌లో సిద్ధం')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'డైలాగ్ మూసివేయండి' })).toBeInTheDocument();
  });

  it('R12: saving the full 50-guide pack refreshes personal pack availability cleanly while partial pack never claims full availability', async () => {
    installMockCaches();

    render(
      <MemoryRouter initialEntries={['/services']}>
        <ServicesDirectory />
      </MemoryRouter>,
    );

    // Select 2 guides across 2 categories without saving personal pack yet
    fireEvent.click(screen.getByRole('button', { name: /My offline guides/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Indian Passport/i }));
    fireEvent.click(
      screen.getByRole('checkbox', { name: /Income Certificate — Telangana MeeSeva/i }),
    );
    expect(screen.queryByText('Available offline')).not.toBeInTheDocument();

    // Save all 50 guides from inside modal -> both full pack and personal pack refresh to saved
    fireEvent.click(screen.getByRole('button', { name: /Or save all 50 guides offline/i }));
    await waitFor(() => {
      expect(screen.getByText('Available offline')).toBeInTheDocument();
    });
    expect(await isCatalogPackPersisted()).toBe(true);
  });

  it('R13 & R14: unmounting during pending save/verification and unavailable CacheStorage produce no errors or false saved state', async () => {
    const { deferredAdds } = installMockCaches({ deferOnUrlSubstring: 'catalog-identity' });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    const { unmount } = render(<HookHarness />);
    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(latest.status).toBe('unsaved'));

    let savePromise!: Promise<void>;
    act(() => {
      savePromise = latest.saveSelectedOffline();
    });
    await waitFor(() => expect(deferredAdds).toHaveLength(1));

    // Unmount mid-flight then resolve -> must settle cleanly with zero errors
    unmount();
    await act(async () => {
      deferredAdds[0].deferred.resolve();
      await savePromise;
    });

    // R14: CacheStorage unavailable -> never falsely marks saved and reports cache-unavailable notice
    delete (window as { caches?: unknown }).caches;
    localStorage.clear();
    render(<HookHarness />);
    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await act(async () => {
      await latest.saveSelectedOffline();
    });
    expect(latest.status).toBe('unsaved');
    expect(latest.notice).toMatch(/Offline storage is unavailable/i);
  });
});

function installThrowingCachesGetter(message = 'Storage disabled') {
  Object.defineProperty(window, 'caches', {
    configurable: true,
    get() {
      throw new DOMException(message, 'SecurityError');
    },
  });
}

describe('Phase D.2 — Restricted CacheStorage Access & State Recovery (S01–S15)', () => {
  let originalCachesDescriptor: PropertyDescriptor | undefined;

  beforeEach(async () => {
    originalCachesDescriptor = Object.getOwnPropertyDescriptor(window, 'caches');
    localStorage.clear();
    await switchLanguage('en');
    setManifest(BUILD_V1_URLS);
    Object.defineProperty(window.navigator, 'onLine', { value: true, configurable: true });
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    if (originalCachesDescriptor) {
      Object.defineProperty(window, 'caches', originalCachesDescriptor);
    } else {
      delete (window as { caches?: unknown }).caches;
    }
    document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`)?.remove();
    Object.defineProperty(window.navigator, 'onLine', { value: true, configurable: true });
  });

  it('S02: throwing CacheStorage getter during initial availability check resolves safely without SecurityError rejection', async () => {
    installThrowingCachesGetter();
    localStorage.setItem(
      'civicease-offline-pack-slugs-v1',
      JSON.stringify(['indian-passport']),
    );

    const directFull = await isCatalogPackPersisted();
    expect(directFull).toBe(false);

    const directSubset = await areCatalogCategoriesPersisted(['identity']);
    expect(directSubset).toEqual({
      persisted: false,
      cachedCategories: [],
      missingCategories: ['identity'],
      reason: 'cache-unavailable',
    });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);
    await act(async () => {
      await latest.refreshAvailability();
    });

    expect(latest.selectedSlugs).toEqual(['indian-passport']);
    expect(latest.status).toBe('unsaved');
    expect(latest.cachedCategoryCount).toBe(0);
  });

  it('S03: previously saved personal pack downgrades obsolete saved status when CacheStorage getter later throws SecurityError', async () => {
    installMockCaches();

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);
    act(() => {
      latest.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(latest.status).toBe('unsaved'));

    await act(async () => {
      await latest.saveSelectedOffline();
    });
    expect(latest.status).toBe('saved');
    expect(latest.cachedCategoryCount).toBe(1);

    // Restrict storage dynamically, then revalidate -> must NOT reject or retain obsolete 'saved' / count=1
    installThrowingCachesGetter('Storage disabled');

    await act(async () => {
      await latest.refreshAvailability();
    });

    expect(latest.selectedSlugs).toEqual(['indian-passport']);
    expect(latest.status).toBe('unsaved');
    expect(latest.cachedCategoryCount).toBe(0);
    expect(latest.notice).toMatch(/Offline storage is unavailable/i);
  });

  it('S01: handles completely missing or null CacheStorage cleanly across catalog helpers and hooks', async () => {
    delete (window as { caches?: unknown }).caches;
    expect(await isCatalogPackPersisted()).toBe(false);
    expect(await areCatalogCategoriesPersisted(['identity'])).toEqual({
      persisted: false,
      cachedCategories: [],
      missingCategories: ['identity'],
      reason: 'cache-unavailable',
    });
    expect(await prefetchCatalogCategories(['identity'])).toEqual({
      persisted: false,
      cachedCount: 0,
      total: 1,
      reason: 'cache-unavailable',
    });

    Object.defineProperty(window, 'caches', {
      value: null,
      configurable: true,
      writable: true,
    });
    expect(await prefetchAllCatalogChunks()).toEqual({
      persisted: false,
      cachedCount: 0,
      total: 8,
      reason: 'cache-unavailable',
    });
  });

  it('S04 & S10 & S11: downgrades saved full and personal packs when storage becomes restricted (including on online event) and restores availability once accessible again', async () => {
    const { mockCaches } = installMockCaches();

    let personal!: ReturnType<typeof usePersonalOfflinePack>;
    let full!: ReturnType<typeof useOfflinePack>;
    function DualHarness() {
      personal = usePersonalOfflinePack();
      full = useOfflinePack();
      return null;
    }

    render(<DualHarness />);
    act(() => {
      personal.toggleSlug('indian-passport');
    });
    await waitFor(() => expect(personal.status).toBe('unsaved'));

    await act(async () => {
      await full.saveAllOffline();
    });
    await waitFor(() => {
      expect(full.state).toBe('saved');
      expect(personal.status).toBe('saved');
      expect(personal.cachedCategoryCount).toBe(1);
    });

    // Restrict CacheStorage getter and fire browser online event (S04 + S10)
    installThrowingCachesGetter('Storage disabled');
    await act(async () => {
      window.dispatchEvent(new Event('online'));
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(full.state).toBe('idle');
      expect(personal.status).toBe('unsaved');
      expect(personal.cachedCategoryCount).toBe(0);
      expect(personal.notice).toMatch(/Offline storage is unavailable/i);
    });
    // Selected guides must NOT be wiped when storage is restricted
    expect(personal.selectedSlugs).toEqual(['indian-passport']);

    // Restore CacheStorage (still holding the 8 previously persisted chunks) -> online revalidates back to saved (S11)
    Object.defineProperty(window, 'caches', {
      value: mockCaches,
      configurable: true,
      writable: true,
    });
    await act(async () => {
      window.dispatchEvent(new Event('online'));
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(full.state).toBe('saved');
      expect(personal.status).toBe('saved');
      expect(personal.cachedCategoryCount).toBe(1);
      expect(personal.notice).toBeNull();
    });
  });

  it('S05 & S06 & S07: handles caches.has(), caches.open(), and cache.keys() rejections without unhandled rejections or stuck saving state', async () => {
    // S05: caches.has() rejects
    Object.defineProperty(window, 'caches', {
      configurable: true,
      writable: true,
      value: {
        has: vi.fn(async () => {
          throw new DOMException('Blocked has', 'SecurityError');
        }),
        open: vi.fn(),
      },
    });
    expect(await isCatalogPackPersisted()).toBe(false);
    expect(await areCatalogCategoriesPersisted(['identity'])).toEqual({
      persisted: false,
      cachedCategories: [],
      missingCategories: ['identity'],
      reason: 'cache-unavailable',
    });

    // S06: caches.open() rejects
    Object.defineProperty(window, 'caches', {
      configurable: true,
      writable: true,
      value: {
        has: vi.fn(async () => true),
        open: vi.fn(async () => {
          throw new DOMException('Blocked open', 'SecurityError');
        }),
      },
    });
    expect(await prefetchCatalogCategories(['identity'])).toEqual({
      persisted: false,
      cachedCount: 0,
      total: 1,
      reason: 'cache-unavailable',
    });
    expect(await prefetchAllCatalogChunks()).toEqual({
      persisted: false,
      cachedCount: 0,
      total: 8,
      reason: 'cache-unavailable',
    });

    // S07: cache.keys() rejects
    Object.defineProperty(window, 'caches', {
      configurable: true,
      writable: true,
      value: {
        has: vi.fn(async () => true),
        open: vi.fn(async () => ({
          keys: vi.fn(async () => {
            throw new DOMException('Blocked keys', 'SecurityError');
          }),
          add: vi.fn(),
          delete: vi.fn(),
        })),
      },
    });
    expect(await isCatalogPackPersisted()).toBe(false);
    expect(await areCatalogCategoriesPersisted(['identity'])).toEqual({
      persisted: false,
      cachedCategories: [],
      missingCategories: ['identity'],
      reason: 'cache-unavailable',
    });
  });

  it('S08: handles QuotaExceededError during cache write without deleting existing cached chunks or claiming saved', async () => {
    const { store, deleteKeySpy } = installMockCaches();
    // Pre-cache identity cleanly
    expect(await prefetchCatalogCategories(['identity'])).toEqual({
      persisted: true,
      cachedCount: 1,
      total: 1,
    });

    // Override open() so meeseva write fails with QuotaExceededError
    const existingBucket = store.get(CATALOG_CACHE_NAME)!;
    Object.defineProperty(window, 'caches', {
      configurable: true,
      writable: true,
      value: {
        has: vi.fn(async (name: string) => store.has(name)),
        open: vi.fn(async () => ({
          keys: vi.fn(async () => Array.from(existingBucket).map((url) => ({ url }))),
          add: vi.fn(async () => {
            throw new DOMException('Quota exceeded', 'QuotaExceededError');
          }),
          delete: deleteKeySpy,
        })),
      },
    });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);
    act(() => {
      latest.toggleSlug('indian-passport');
      latest.toggleSlug('telangana-income-certificate');
    });
    await waitFor(() => expect(latest.status).toBe('needs-refresh'));

    await act(async () => {
      await latest.saveSelectedOffline();
    });

    expect(latest.status).toBe('needs-refresh');
    expect(latest.cachedCategoryCount).toBe(1);
    expect(latest.notice).toMatch(/Offline storage is unavailable/i);
    expect(deleteKeySpy).not.toHaveBeenCalled();
    expect(existingBucket.size).toBe(1);
  });

  it('S09: offline save attempt with restricted CacheStorage recovers cleanly without stuck saving state', async () => {
    installThrowingCachesGetter('Storage disabled');
    Object.defineProperty(window.navigator, 'onLine', { value: false, configurable: true });

    let personal!: ReturnType<typeof usePersonalOfflinePack>;
    let full!: ReturnType<typeof useOfflinePack>;
    function DualHarness() {
      personal = usePersonalOfflinePack();
      full = useOfflinePack();
      return null;
    }

    render(<DualHarness />);
    act(() => {
      personal.toggleSlug('indian-passport');
    });

    await act(async () => {
      await personal.saveSelectedOffline();
      await full.saveAllOffline();
    });

    expect(personal.status).toBe('unsaved');
    expect(personal.cachedCategoryCount).toBe(0);
    expect(personal.notice).toMatch(/Offline storage is unavailable/i);
    expect(personal.selectedSlugs).toEqual(['indian-passport']);
    expect(full.state).toBe('idle');
    expect(full.notice).toBeTruthy();
  });

  it('S12: stale failed verification cannot overwrite a newer successful verification', async () => {
    const firstHasDeferred = createDeferred<boolean>();
    const cachedBucket = new Set<string>(
      [BUILD_V1_URLS[0], BUILD_V1_URLS[1]].map((u) => new URL(u, window.location.origin).toString()),
    );

    let hasCallCount = 0;
    Object.defineProperty(window, 'caches', {
      configurable: true,
      writable: true,
      value: {
        has: vi.fn(() => {
          hasCallCount += 1;
          if (hasCallCount === 1) {
            return firstHasDeferred.promise;
          }
          return Promise.resolve(true);
        }),
        open: vi.fn(async () => ({
          keys: vi.fn(async () => Array.from(cachedBucket).map((url) => ({ url }))),
          add: vi.fn(),
          delete: vi.fn(),
        })),
      },
    });

    let latest!: ReturnType<typeof usePersonalOfflinePack>;
    function HookHarness() {
      latest = usePersonalOfflinePack();
      return null;
    }

    render(<HookHarness />);
    act(() => {
      latest.toggleSlug('indian-passport');
    });

    // Trigger verify #1 (blocked on firstHasDeferred)
    let staleVerifyPromise!: Promise<void>;
    act(() => {
      staleVerifyPromise = latest.refreshAvailability();
    });
    await waitFor(() => expect(hasCallCount).toBe(1));

    // Mutate selection to include meeseva too -> verify #2 runs immediately and succeeds as 'saved'
    act(() => {
      latest.toggleSlug('telangana-income-certificate');
    });
    await waitFor(() => {
      expect(latest.status).toBe('saved');
      expect(latest.cachedCategoryCount).toBe(2);
    });

    // Now reject stale verify #1 with SecurityError -> MUST NOT downgrade newer 'saved' state or set error notice
    await act(async () => {
      firstHasDeferred.reject(new DOMException('Stale storage error', 'SecurityError'));
      await staleVerifyPromise;
    });

    expect(latest.status).toBe('saved');
    expect(latest.cachedCategoryCount).toBe(2);
    expect(latest.notice).toBeNull();
  });

  it('S13: unmounting during pending restricted storage verification produces no unhandled rejections', async () => {
    const pendingHas = createDeferred<boolean>();
    Object.defineProperty(window, 'caches', {
      configurable: true,
      writable: true,
      value: {
        has: vi.fn(() => pendingHas.promise),
        open: vi.fn(),
      },
    });

    localStorage.setItem(
      'civicease-offline-pack-slugs-v1',
      JSON.stringify(['indian-passport']),
    );

    function DualHarness() {
      usePersonalOfflinePack();
      useOfflinePack();
      return null;
    }

    const { unmount } = render(<DualHarness />);
    await new Promise((r) => setTimeout(r, 15));
    unmount();

    await act(async () => {
      pendingHas.reject(new DOMException('Unmounted storage failure', 'SecurityError'));
      await Promise.resolve();
    });
  });

  it('S15: shows localized English and Telugu recovery notices in modal when storage is restricted while keeping modal usable', async () => {
    installThrowingCachesGetter('Storage disabled');

    const { unmount } = render(
      <MemoryRouter initialEntries={['/services']}>
        <ServicesDirectory />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /My offline guides/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /Indian Passport/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Offline storage is unavailable/i);
    });
    expect(screen.queryByText('Available offline')).not.toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /Indian Passport/i })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    unmount();

    await switchLanguage('te');
    render(
      <MemoryRouter initialEntries={['/services']}>
        <ServicesDirectory />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /నా ఆఫ్‌లైన్ గైడ్లు/ }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        /ఈ బ్రౌజర్ మోడ్‌లో ఆఫ్‌లైన్ స్టోరేజ్ అందుబాటులో లేదు/,
      );
    });
    expect(screen.queryByText('ఆఫ్‌లైన్‌లో అందుబాటులో ఉంది')).not.toBeInTheDocument();
  });
});
