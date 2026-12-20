import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CATALOG_CACHE_NAME,
  CATALOG_INDEX,
  CATALOG_MANIFEST_META_NAME,
  TOTAL_CATALOG_CATEGORIES,
  getCatalogCategoryCounts,
  getNonEmptyCategories,
  isCatalogPackPersisted,
  loadServiceBySlug,
  prefetchAllCatalogChunks,
} from '../data/catalog';
import { CATALOG_CATEGORIES } from '../data/catalog/types';
import enMessages from '../i18n/en.json';
import teMessages from '../i18n/te.json';
import {
  readDiscoveryPrefs,
  recordRecentServiceVisit,
  togglePinnedServiceSlug,
} from '../hooks/useDiscoveryPrefs';
import { getRescueProfile } from '../lib/rescue/rescueData';
import { filterAndRankServices } from '../lib/smartSearch';

const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;

describe('Lazy Category Catalog, Bilingual Integrity & Discovery Preferences', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    delete (window as { caches?: unknown }).caches;
    document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`)?.remove();
  });

  it('has zero duplicate slugs, exact 50/50 counts across all 8 categories, and zero empty categories', () => {
    const slugs = CATALOG_INDEX.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(CATALOG_INDEX.length);
    expect(CATALOG_INDEX).toHaveLength(50);

    const counts = getCatalogCategoryCounts();
    const visible = getNonEmptyCategories();

    expect(counts.identity).toBe(7);
    expect(counts.meeseva).toBe(8);
    expect(counts['ts-welfare']).toBe(8);
    expect(counts['central-welfare']).toBe(6);
    expect(counts.students).toBe(6);
    expect(counts.transport).toBe(5);
    expect(counts.health).toBe(4);
    expect(counts['utilities-msme']).toBe(6);

    expect(visible).toHaveLength(8);
    expect(visible).toContain('identity');
    expect(visible).toContain('meeseva');
    expect(visible).toContain('ts-welfare');
    expect(visible).toContain('central-welfare');
    expect(visible).toContain('students');
    expect(visible).toContain('transport');
    expect(visible).toContain('health');
    expect(visible).toContain('utilities-msme');
  });

  it('filters bilingual keywords, taglines, Batch A–D services, and audience roles cleanly', () => {
    const studentMatches = CATALOG_INDEX.filter((s) => s.audiences.includes('student'));
    expect(studentMatches.some((s) => s.slug === 'telangana-epass-scholarship')).toBe(true);
    expect(studentMatches.some((s) => s.slug === 'apaar-abc-student-id')).toBe(true);
    expect(studentMatches.some((s) => s.slug === 'nsp-central-scholarships')).toBe(true);
    expect(studentMatches.some((s) => s.slug === 'pm-vidyalaxmi-education-loan')).toBe(true);

    const farmerMatches = CATALOG_INDEX.filter((s) => s.audiences.includes('farmer'));
    expect(farmerMatches.map((s) => s.slug)).toContain('telangana-rythu-bharosa');
    expect(farmerMatches.map((s) => s.slug)).toContain('pm-kisan-samman-nidhi');
    expect(farmerMatches.map((s) => s.slug)).toContain('telangana-bhu-bharati-land-records');

    const driverMatches = CATALOG_INDEX.filter((s) => s.audiences.includes('driver'));
    expect(driverMatches.map((s) => s.slug)).toContain('telangana-driving-licence');
    expect(driverMatches.map((s) => s.slug)).toContain('telangana-vehicle-rc-transfer');
    expect(driverMatches.map((s) => s.slug)).toContain('telangana-hsrp-echallan');

    const businessMatches = CATALOG_INDEX.filter((s) => s.audiences.includes('business'));
    expect(businessMatches.map((s) => s.slug)).toContain('udyam-msme-registration');
    expect(businessMatches.map((s) => s.slug)).toContain('fssai-basic-food-registration');

    expect(filterAndRankServices(CATALOG_INDEX, 'hypothecation')[0]?.slug).toBe(
      'telangana-vehicle-rc-transfer',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'form 35')[0]?.slug).toBe(
      'telangana-hypothecation-termination',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'hsrp')[0]?.slug).toBe('telangana-hsrp-echallan');
    expect(filterAndRankServices(CATALOG_INDEX, 'igrs ec')[0]?.slug).toBe(
      'telangana-encumbrance-certificate-ec',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'bhu bharati')[0]?.slug).toBe(
      'telangana-bhu-bharati-land-records',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'dharani')[0]?.slug).toBe(
      'telangana-bhu-bharati-land-records',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'tgspdcl')[0]?.slug).toBe(
      'tgspdcl-electricity-connection',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'hmwssb')[0]?.slug).toBe(
      'hmwssb-water-sewerage-connection',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'udyam')[0]?.slug).toBe('udyam-msme-registration');
    expect(filterAndRankServices(CATALOG_INDEX, 'fssai')[0]?.slug).toBe(
      'fssai-basic-food-registration',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'digilocker')[0]?.slug).toBe('digilocker-setup');
    expect(filterAndRankServices(CATALOG_INDEX, 'apaar')[0]?.slug).toBe('apaar-abc-student-id');
    expect(filterAndRankServices(CATALOG_INDEX, 'ews certificate')[0]?.slug).toBe(
      'telangana-ews-certificate',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'family member certificate')[0]?.slug).toBe(
      'telangana-family-member-certificate',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'gruha jyothi')[0]?.slug).toBe(
      'telangana-gruha-jyothi',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'mahalakshmi')[0]?.slug).toBe(
      'telangana-mahalakshmi-scheme',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'indiramma indlu')[0]?.slug).toBe(
      'telangana-indiramma-indlu',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'pm kisan')[0]?.slug).toBe(
      'pm-kisan-samman-nidhi',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'ujjwala')[0]?.slug).toBe('pm-ujjwala-yojana');
    expect(filterAndRankServices(CATALOG_INDEX, 'svanidhi')[0]?.slug).toBe('pm-svanidhi-loan');
    expect(filterAndRankServices(CATALOG_INDEX, 'nsp')[0]?.slug).toBe('nsp-central-scholarships');
    expect(filterAndRankServices(CATALOG_INDEX, 'gap certificate')[0]?.slug).toBe(
      'telangana-bonafide-gap-certificate',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'deet')[0]?.slug).toBe(
      'telangana-deet-employment-exchange',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'vidyalaxmi')[0]?.slug).toBe(
      'pm-vidyalaxmi-education-loan',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'overseas scholarship')[0]?.slug).toBe(
      'telangana-overseas-scholarship',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'vay vandana')[0]?.slug).toBe(
      'ayushman-bharat-vay-vandana',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'sadarem')[0]?.slug).toBe(
      'telangana-sadarem-udid-card',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'senior citizen')[0]?.slug).toBe(
      'telangana-senior-citizen-card',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'డిజిలాకర్')[0]?.slug).toBe('digilocker-setup');
    expect(filterAndRankServices(CATALOG_INDEX, 'కుటుంబ సభ్యుల పత్రం')[0]?.slug).toBe(
      'telangana-family-member-certificate',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'రైతు భరోసా')[0]?.slug).toBe(
      'telangana-rythu-bharosa',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'సుకన్య సమృద్ధి')[0]?.slug).toBe(
      'sukanya-samriddhi-yojana',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'వయ వందన')[0]?.slug).toBe(
      'ayushman-bharat-vay-vandana',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'సదరం')[0]?.slug).toBe(
      'telangana-sadarem-udid-card',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'భూ భారతి')[0]?.slug).toBe(
      'telangana-bhu-bharati-land-records',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'ఉద్యమ్')[0]?.slug).toBe('udyam-msme-registration');
    expect(filterAndRankServices(CATALOG_INDEX, 'ఫుడ్ లైసెన్స్')[0]?.slug).toBe(
      'fssai-basic-food-registration',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'స్కాలర్‌షిప్')[0]?.slug).toBe(
      'telangana-epass-scholarship',
    );
  });

  it('persists pinned schemes and capped max-3 recent visits in localStorage', () => {
    togglePinnedServiceSlug('indian-passport');
    togglePinnedServiceSlug('telangana-income-certificate');
    expect(readDiscoveryPrefs().pinnedSlugs).toEqual([
      'telangana-income-certificate',
      'indian-passport',
    ]);

    togglePinnedServiceSlug('indian-passport');
    expect(readDiscoveryPrefs().pinnedSlugs).toEqual(['telangana-income-certificate']);

    recordRecentServiceVisit('indian-passport');
    recordRecentServiceVisit('pan-card');
    recordRecentServiceVisit('voter-id-card');
    recordRecentServiceVisit('telangana-ration-card');
    expect(readDiscoveryPrefs().recentSlugs).toEqual([
      'telangana-ration-card',
      'voter-id-card',
      'pan-card',
    ]);

    recordRecentServiceVisit('pan-card');
    expect(readDiscoveryPrefs().recentSlugs).toEqual([
      'pan-card',
      'telangana-ration-card',
      'voter-id-card',
    ]);

    recordRecentServiceVisit('does-not-exist');
    togglePinnedServiceSlug('does-not-exist');
    expect(readDiscoveryPrefs().recentSlugs).not.toContain('does-not-exist');
    expect(readDiscoveryPrefs().pinnedSlugs).not.toContain('does-not-exist');
  });

  it('validates schema integrity, Telugu script, https links, caching, and Rescue profile parity for every catalog entry', async () => {
    for (const summary of CATALOG_INDEX) {
      // Index bilingual quality
      expect(summary.titleEn.trim().length, `${summary.slug} titleEn`).toBeGreaterThan(2);
      expect(summary.taglineEn.trim().length, `${summary.slug} taglineEn`).toBeGreaterThan(8);
      expect(summary.titleTe, `${summary.slug} titleTe Telugu`).toMatch(TELUGU_SCRIPT_RE);
      expect(summary.taglineTe, `${summary.slug} taglineTe Telugu`).toMatch(TELUGU_SCRIPT_RE);

      // Lazy chunk loads cleanly & matches category
      const loaded = await loadServiceBySlug(summary.slug);
      expect(loaded, `chunk for ${summary.slug}`).not.toBeNull();
      expect(loaded!.slug).toBe(summary.slug);
      expect(loaded!.category).toBe(summary.category);

      // Official HTTPS URL only (no http:// or placeholder)
      expect(loaded!.officialPortalUrl).toMatch(/^https:\/\//);
      expect(loaded!.officialPortalUrl).not.toMatch(/example\.com|localhost|placeholder/i);

      // Full blueprint bilingual questions, options, fees, documents, steps & traps
      expect(loaded!.summaryTe, `${summary.slug} summaryTe`).toMatch(TELUGU_SCRIPT_RE);
      expect(loaded!.documentsJson.length, `${summary.slug} docs`).toBeGreaterThan(0);
      expect(loaded!.stepsJson.length, `${summary.slug} steps`).toBeGreaterThan(0);

      for (const q of loaded!.decisionTreeJson) {
        expect(q.questionTe, `${summary.slug}:${q.id} questionTe`).toMatch(TELUGU_SCRIPT_RE);
        for (const opt of q.options) {
          expect(opt.labelTe, `${summary.slug}:${q.id}:${opt.value} labelTe`).toMatch(
            TELUGU_SCRIPT_RE,
          );
        }
      }
      for (const fee of loaded!.feesJson) {
        expect(fee.labelTe, `${summary.slug}:${fee.id} fee.labelTe`).toMatch(TELUGU_SCRIPT_RE);
      }
      for (const doc of loaded!.documentsJson) {
        expect(doc.nameEn.trim().length).toBeGreaterThan(2);
        expect(doc.nameTe, `${summary.slug}:${doc.id} nameTe`).toMatch(TELUGU_SCRIPT_RE);
      }
      for (const step of loaded!.stepsJson) {
        expect(step.titleEn.trim().length).toBeGreaterThan(2);
        expect(step.titleTe, `${summary.slug}:step-${step.order} titleTe`).toMatch(TELUGU_SCRIPT_RE);
      }
      for (const trap of loaded!.rejectionTrapsJson) {
        expect(trap.titleTe, `${summary.slug}:${trap.id} trap.titleTe`).toMatch(TELUGU_SCRIPT_RE);
      }

      // Rescue / RTI profile parity
      const rescue = getRescueProfile(summary.slug);
      expect(rescue, `rescue profile for ${summary.slug}`).not.toBeNull();
      expect(rescue!.slug).toBe(summary.slug);
      if (rescue!.authorityLevel === 'CENTRAL') {
        expect(rescue!.steps[2].portalUrl).toBe('https://rtionline.gov.in');
      } else {
        expect(rescue!.steps[2].portalUrl).toBe('https://tsic.telangana.gov.in');
      }

      // Repeat call returns cached object identity immediately
      const cached = await loadServiceBySlug(summary.slug);
      expect(cached).toBe(loaded);
    }

    expect(await loadServiceBySlug('unknown-service-slug')).toBeNull();
  });

  it('verifies exact build-hashed catalog URLs in CacheStorage, rejects obsolete hashes, prunes stale entries, resets on eviction, and enforces EN/TE i18n parity', async () => {
    const oldUrls = CATALOG_CATEGORIES.map(
      (cat, idx) => `/assets/catalog-${cat}-OLD0000${idx + 1}.js`,
    );
    const newUrls = CATALOG_CATEGORIES.map(
      (cat, idx) => `/assets/catalog-${cat}-NEW0000${idx + 1}.js`,
    );

    const setManifestMeta = (urls: readonly string[]) => {
      document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`)?.remove();
      const meta = document.createElement('meta');
      meta.setAttribute('name', CATALOG_MANIFEST_META_NAME);
      meta.setAttribute('content', urls.join(','));
      document.head.appendChild(meta);
    };

    const createMockCaches = (initialUrls: readonly string[] = []) => {
      const store = new Map<string, Set<string>>();
      if (initialUrls.length > 0) {
        store.set(
          CATALOG_CACHE_NAME,
          new Set(initialUrls.map((u) => new URL(u, window.location.origin).toString())),
        );
      }
      const mockCaches = {
        has: vi.fn(async (name: string) => store.has(name)),
        open: vi.fn(async (name: string) => {
          if (!store.has(name)) store.set(name, new Set<string>());
          const bucket = store.get(name)!;
          return {
            keys: vi.fn(async () => Array.from(bucket).map((url) => ({ url }))),
            add: vi.fn(async (url: string) => {
              bucket.add(new URL(url, window.location.origin).toString());
            }),
            delete: vi.fn(async (req: string | { url: string }) => {
              const target = typeof req === 'string' ? req : req.url;
              return bucket.delete(target);
            }),
          };
        }),
        delete: vi.fn(async (name: string) => store.delete(name)),
      };
      Object.defineProperty(window, 'caches', {
        value: mockCaches,
        configurable: true,
        writable: true,
      });
      return { store, mockCaches };
    };

    // 1. When window.caches is unavailable, prefetchAllCatalogChunks must NOT report persisted: true
    setManifestMeta(newUrls);
    delete (window as { caches?: unknown }).caches;
    const progressNoCache: Array<[number, number]> = [];
    const noCacheResult = await prefetchAllCatalogChunks((loaded, total) => {
      progressNoCache.push([loaded, total]);
    });
    expect(noCacheResult).toEqual({
      persisted: false,
      cachedCount: 0,
      total: TOTAL_CATALOG_CATEGORIES,
      reason: 'cache-unavailable',
    });
    expect(progressNoCache).toEqual([
      [1, 8],
      [2, 8],
      [3, 8],
      [4, 8],
      [5, 8],
      [6, 8],
      [7, 8],
      [8, 8],
    ]);
    expect(await isCatalogPackPersisted()).toBe(false);

    // 2. When build manifest meta is absent (e.g. dev mode), do not falsely mark persisted
    document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`)?.remove();
    createMockCaches();
    expect(await prefetchAllCatalogChunks()).toEqual({
      persisted: false,
      cachedCount: 0,
      total: TOTAL_CATALOG_CATEGORIES,
      reason: 'incomplete',
    });
    expect(await isCatalogPackPersisted()).toBe(false);

    // 3. Regression: 8 cached chunks with OBSOLETE hashes must NOT pass current-build check
    setManifestMeta(newUrls);
    const { store, mockCaches } = createMockCaches(oldUrls);
    expect(await isCatalogPackPersisted()).toBe(false);

    // Prefetch caches all 8 NEW hashes and prunes all 8 OLD hashes
    const persistedResult = await prefetchAllCatalogChunks();
    expect(persistedResult).toEqual({
      persisted: true,
      cachedCount: 8,
      total: 8,
    });
    const remainingUrls = Array.from(store.get(CATALOG_CACHE_NAME) ?? []);
    expect(remainingUrls).toHaveLength(8);
    for (const oldPath of oldUrls) {
      expect(remainingUrls.some((u) => u.endsWith(oldPath))).toBe(false);
    }
    for (const newPath of newUrls) {
      expect(remainingUrls.some((u) => u.endsWith(newPath))).toBe(true);
    }
    expect(await isCatalogPackPersisted()).toBe(true);

    // 4. Query-string mismatch (e.g. ?v=stale) must NOT satisfy exact full-URL match and gets pruned on prefetch
    const bucket = store.get(CATALOG_CACHE_NAME)!;
    const cleanIdentityUrl = new URL(newUrls[0], window.location.origin).toString();
    bucket.delete(cleanIdentityUrl);
    bucket.add(`${cleanIdentityUrl}?v=stale`);
    expect(await isCatalogPackPersisted()).toBe(false);

    const refreshed = await prefetchAllCatalogChunks();
    expect(refreshed).toEqual({ persisted: true, cachedCount: 8, total: 8 });
    expect(bucket.has(`${cleanIdentityUrl}?v=stale`)).toBe(false);
    expect(bucket.has(cleanIdentityUrl)).toBe(true);
    expect(await isCatalogPackPersisted()).toBe(true);

    // 5. Partial eviction (7/8 current-build chunks) -> isCatalogPackPersisted() returns false
    bucket.delete(new URL(newUrls[6], window.location.origin).toString());
    expect(await isCatalogPackPersisted()).toBe(false);

    // 6. Full cache eviction -> isCatalogPackPersisted() returns false
    await mockCaches.delete(CATALOG_CACHE_NAME);
    expect(await isCatalogPackPersisted()).toBe(false);

    // 7. 100% EN/TE i18n key parity
    const flattenKeys = (obj: Record<string, unknown>, prefix = ''): string[] =>
      Object.entries(obj).flatMap(([k, v]) => {
        const next = prefix ? `${prefix}.${k}` : k;
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          return flattenKeys(v as Record<string, unknown>, next);
        }
        return [next];
      });

    expect(flattenKeys(teMessages).sort()).toEqual(flattenKeys(enMessages).sort());
  });
});
