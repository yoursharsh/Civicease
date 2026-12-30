import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { Prisma, ServiceCategory } from '@prisma/client';
import { SEED_SERVICES } from '../prisma/seedData.js';
import { reconcileMissingServices, type ServiceSeedClient } from '../prisma/seed.js';
import { filterAndRankServices } from '../src/lib/smartSearch.js';
import type {
  DecisionQuestion,
  FeeTier,
  RejectionTrap,
  ServiceDocument,
  ServiceStep,
} from '../src/types/service.js';

type FrontendCategoryId =
  | 'identity'
  | 'meeseva'
  | 'ts-welfare'
  | 'central-welfare'
  | 'students'
  | 'transport'
  | 'health'
  | 'utilities-msme';

interface FrontendCatalogSummary {
  slug: string;
  category: FrontendCategoryId;
  keywords: string[];
}

interface FrontendServiceBlueprint {
  id: string;
  slug: string;
  category: FrontendCategoryId;
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  summaryTe: string;
  officialPortalUrl: string;
  estimatedTimeEn: string;
  estimatedTimeTe: string;
  searchAliases?: string[];
  lastVerifiedAt: string;
  decisionTreeJson: DecisionQuestion[];
  feesJson: FeeTier[];
  documentsJson: ServiceDocument[];
  stepsJson: ServiceStep[];
  rejectionTrapsJson: RejectionTrap[];
  isActive: boolean;
}

const FRONTEND_TO_BACKEND_CATEGORY: Record<FrontendCategoryId, ServiceCategory> = {
  identity: 'IDENTITY',
  transport: 'TRANSPORT',
  meeseva: 'CERTIFICATES',
  'utilities-msme': 'CERTIFICATES',
  students: 'SCHOLARSHIPS',
  'ts-welfare': 'WELFARE',
  'central-welfare': 'WELFARE',
  health: 'HEALTHCARE',
};

const FRONTEND_CATEGORY_FILES: readonly FrontendCategoryId[] = [
  'identity',
  'meeseva',
  'ts-welfare',
  'central-welfare',
  'students',
  'transport',
  'health',
  'utilities-msme',
];

const VALID_PRISMA_CATEGORIES = new Set<ServiceCategory>([
  'IDENTITY',
  'TRANSPORT',
  'CERTIFICATES',
  'SCHOLARSHIPS',
  'WELFARE',
  'HEALTHCARE',
]);

/**
 * Test-only loader that imports the actual exported frontend catalog index and
 * all 8 category chunk modules directly via file URLs. Keeps server/ runtime
 * builds (render.yaml rootDir: server) free of client imports and requires no DOM.
 */
async function loadExportedFrontendCatalog(): Promise<{
  summaries: readonly FrontendCatalogSummary[];
  blueprints: FrontendServiceBlueprint[];
}> {
  const testDir = path.dirname(fileURLToPath(import.meta.url));
  const catalogDir = path.resolve(testDir, '../../client/src/data/catalog');

  const indexModule = (await import(
    pathToFileURL(path.join(catalogDir, 'index.ts')).href
  )) as { CATALOG_INDEX: readonly FrontendCatalogSummary[] };

  const chunkLists = await Promise.all(
    FRONTEND_CATEGORY_FILES.map(async (cat) => {
      const mod = (await import(
        pathToFileURL(path.join(catalogDir, 'chunks', `${cat}.ts`)).href
      )) as { CHUNK_SERVICES: readonly FrontendServiceBlueprint[] };
      return mod.CHUNK_SERVICES;
    }),
  );

  return {
    summaries: indexModule.CATALOG_INDEX,
    blueprints: chunkLists.flat(),
  };
}

interface StoredServiceRow {
  slug: string;
  category: string;
  titleEn: string;
  titleTe: string;
  officialPortalUrl: string;
  lastVerifiedAt: Date;
  isActive: boolean;
}

function createInMemorySeedStore(initial: StoredServiceRow[] = []) {
  const rows = new Map<string, StoredServiceRow>(initial.map((r) => [r.slug, { ...r }]));
  let upsertCalls = 0;

  const client: ServiceSeedClient = {
    service: {
      findMany: async () => [...rows.keys()].map((slug) => ({ slug })),
      upsert: async (args: {
        where: { slug: string };
        create: Prisma.ServiceCreateInput;
        update: Prisma.ServiceUpdateInput;
      }) => {
        upsertCalls += 1;
        const existing = rows.get(args.where.slug);
        if (existing) {
          // Prisma update: {} leaves existing row completely untouched
          if (Object.keys(args.update).length > 0) {
            Object.assign(existing, args.update);
          }
          return existing;
        }
        const created: StoredServiceRow = {
          slug: args.create.slug,
          category: String(args.create.category),
          titleEn: args.create.titleEn,
          titleTe: args.create.titleTe,
          officialPortalUrl: args.create.officialPortalUrl,
          lastVerifiedAt:
            args.create.lastVerifiedAt instanceof Date
              ? args.create.lastVerifiedAt
              : new Date(String(args.create.lastVerifiedAt)),
          isActive: args.create.isActive ?? true,
        };
        rows.set(created.slug, created);
        return created;
      },
    },
  };

  return {
    client,
    rows,
    getUpsertCalls: () => upsertCalls,
  };
}

describe('BE-01 — Frontend & Backend 50-Guide Catalog Parity + Non-Destructive Idempotent Seeding', () => {
  it('contains exactly 50 distinct services matching every exported slug in client CATALOG_INDEX and chunks', async () => {
    const { summaries, blueprints } = await loadExportedFrontendCatalog();

    expect(SEED_SERVICES).toHaveLength(50);
    expect(summaries).toHaveLength(50);
    expect(blueprints).toHaveLength(50);

    const backendSlugs = SEED_SERVICES.map((s) => s.slug);
    const uniqueBackendSlugs = new Set(backendSlugs);
    expect(uniqueBackendSlugs.size).toBe(50);

    const summarySlugs = summaries.map((s) => s.slug);
    const chunkSlugs = blueprints.map((s) => s.slug);
    expect(new Set(summarySlugs).size).toBe(50);
    expect(new Set(chunkSlugs).size).toBe(50);

    expect(summarySlugs.filter((slug) => !uniqueBackendSlugs.has(slug))).toEqual([]);
    expect(backendSlugs.filter((slug) => !new Set(summarySlugs).has(slug))).toEqual([]);
    expect(chunkSlugs.filter((slug) => !uniqueBackendSlugs.has(slug))).toEqual([]);
  });

  it('matches actual exported frontend blueprint content across all 50 services (while allowing documented extra backend searchAliases)', async () => {
    const { summaries, blueprints } = await loadExportedFrontendCatalog();
    const summaryBySlug = new Map(summaries.map((s) => [s.slug, s]));
    const backendBySlug = new Map(SEED_SERVICES.map((s) => [s.slug, s]));

    for (const fe of blueprints) {
      const be = backendBySlug.get(fe.slug);
      const summary = summaryBySlug.get(fe.slug);
      expect(be, `Missing backend seed for ${fe.slug}`).toBeDefined();
      expect(summary, `Missing frontend summary for ${fe.slug}`).toBeDefined();
      if (!be || !summary) continue;

      // Explicit frontend-to-backend category mapping
      expect(be.category, `Category mapping mismatch for ${fe.slug}`).toBe(
        FRONTEND_TO_BACKEND_CATEGORY[summary.category],
      );
      expect(fe.category, `Chunk category mismatch for ${fe.slug}`).toBe(summary.category);

      // Core bilingual metadata & official portal links
      expect(be.titleEn, `titleEn mismatch for ${fe.slug}`).toBe(fe.titleEn);
      expect(be.titleTe, `titleTe mismatch for ${fe.slug}`).toBe(fe.titleTe);
      expect(be.summaryEn, `summaryEn mismatch for ${fe.slug}`).toBe(fe.summaryEn);
      expect(be.summaryTe, `summaryTe mismatch for ${fe.slug}`).toBe(fe.summaryTe);
      expect(be.officialPortalUrl, `officialPortalUrl mismatch for ${fe.slug}`).toBe(
        fe.officialPortalUrl,
      );
      expect(be.estimatedTimeEn, `estimatedTimeEn mismatch for ${fe.slug}`).toBe(
        fe.estimatedTimeEn,
      );
      expect(be.estimatedTimeTe, `estimatedTimeTe mismatch for ${fe.slug}`).toBe(
        fe.estimatedTimeTe,
      );

      // Normalized verification timestamp (ISO string vs Date)
      expect(be.lastVerifiedAt.toISOString(), `lastVerifiedAt mismatch for ${fe.slug}`).toBe(
        new Date(fe.lastVerifiedAt).toISOString(),
      );

      // Decision tree (question IDs, option values, bilingual labels and hints)
      expect(be.decisionTreeJson, `decisionTreeJson mismatch for ${fe.slug}`).toEqual(
        fe.decisionTreeJson,
      );

      // Fees, document requirements, steps, and rejection guidance
      expect(be.feesJson, `feesJson mismatch for ${fe.slug}`).toEqual(fe.feesJson);
      expect(be.documentsJson, `documentsJson mismatch for ${fe.slug}`).toEqual(fe.documentsJson);
      expect(be.stepsJson, `stepsJson mismatch for ${fe.slug}`).toEqual(fe.stepsJson);
      expect(be.rejectionTrapsJson, `rejectionTrapsJson mismatch for ${fe.slug}`).toEqual(
        fe.rejectionTrapsJson,
      );

      // Every original frontend search alias must remain represented in backend searchAliases
      // (additional documented backend search aliases merged from catalog index keywords are allowed)
      const backendAliasSet = new Set(be.searchAliases);
      for (const alias of fe.searchAliases ?? []) {
        expect(
          backendAliasSet.has(alias),
          `Frontend search alias "${alias}" missing on backend service ${fe.slug}`,
        ).toBe(true);
      }
    }
  });

  it('validates bilingual fields, HTTPS portal URLs, Prisma categories, and non-empty rule data for all 50 services', () => {
    for (const svc of SEED_SERVICES) {
      expect(VALID_PRISMA_CATEGORIES.has(svc.category), `Invalid category on ${svc.slug}`).toBe(true);
      expect(svc.titleEn.trim().length, `titleEn on ${svc.slug}`).toBeGreaterThan(2);
      expect(svc.titleTe.trim().length, `titleTe on ${svc.slug}`).toBeGreaterThan(2);
      expect(svc.summaryEn.trim().length, `summaryEn on ${svc.slug}`).toBeGreaterThan(10);
      expect(svc.summaryTe.trim().length, `summaryTe on ${svc.slug}`).toBeGreaterThan(10);
      expect(svc.officialPortalUrl, `portal URL on ${svc.slug}`).toMatch(/^https:\/\//);
      expect(svc.estimatedTimeEn.trim().length, `estimatedTimeEn on ${svc.slug}`).toBeGreaterThan(2);
      expect(svc.estimatedTimeTe.trim().length, `estimatedTimeTe on ${svc.slug}`).toBeGreaterThan(2);
      expect(Number.isNaN(svc.lastVerifiedAt.getTime()), `lastVerifiedAt on ${svc.slug}`).toBe(false);
      expect(svc.searchAliases.length, `searchAliases on ${svc.slug}`).toBeGreaterThan(0);
      expect(svc.decisionTreeJson.length, `decisionTreeJson on ${svc.slug}`).toBeGreaterThan(0);
      expect(svc.feesJson.length, `feesJson on ${svc.slug}`).toBeGreaterThan(0);
      expect(svc.documentsJson.length, `documentsJson on ${svc.slug}`).toBeGreaterThan(0);
      expect(svc.stepsJson.length, `stepsJson on ${svc.slug}`).toBeGreaterThan(0);
      expect(svc.rejectionTrapsJson.length, `rejectionTrapsJson on ${svc.slug}`).toBeGreaterThan(0);
    }
  });

  it('ranks core and newly reconciled guides accurately with backend smart search across all 50 services', () => {
    const assertions: Array<[string, string]> = [
      ['Driving License', 'telangana-driving-licence'],
      ['driving licsense', 'telangana-driving-licence'],
      ['DL', 'telangana-driving-licence'],
      ['PAN', 'pan-card'],
      ['ration card', 'telangana-ration-card'],
      ['voter', 'voter-id-card'],
      ['aadhar', 'aadhaar-card-update'],
      ['digilocker', 'digilocker-setup'],
      ['bhu bharati land', 'telangana-bhu-bharati-land-records'],
      ['udyam', 'udyam-msme-registration'],
      ['పాస్‌పోర్ట్', 'indian-passport'],
      ['రేషన్ కార్డు', 'telangana-ration-card'],
    ];

    for (const [query, expectedSlug] of assertions) {
      const results = filterAndRankServices(SEED_SERVICES, query);
      expect(results.length, `Expected results for "${query}"`).toBeGreaterThan(0);
      expect(results[0]?.slug, `Top result for "${query}"`).toBe(expectedSlug);
    }
  });

  it('inserts missing services idempotently while preserving admin edits and inactive services', async () => {
    const editedTimestamp = new Date('2026-12-25T12:00:00.000Z');
    const store = createInMemorySeedStore([
      {
        slug: 'indian-passport',
        category: 'IDENTITY',
        titleEn: 'Indian Passport (Admin Custom Title)',
        titleTe: 'భారతీయ పాస్‌పోర్ట్ (సవరించినది)',
        officialPortalUrl: 'https://www.passportindia.gov.in',
        lastVerifiedAt: editedTimestamp,
        isActive: true,
      },
      {
        slug: 'pan-card',
        category: 'IDENTITY',
        titleEn: 'PAN Card (Temporarily Disabled by Admin)',
        titleTe: 'పాన్ కార్డ్',
        officialPortalUrl: 'https://www.incometax.gov.in/iec/foportal/',
        lastVerifiedAt: editedTimestamp,
        isActive: false,
      },
    ]);

    // First run: inserts only the 48 missing services, preserves 2 existing
    const firstRun = await reconcileMissingServices(store.client, SEED_SERVICES);
    expect(firstRun.inserted).toHaveLength(48);
    expect(firstRun.preserved).toEqual(['indian-passport', 'pan-card']);
    expect(store.rows.size).toBe(50);
    expect(store.getUpsertCalls()).toBe(48);

    // Admin edits and inactive flag must be 100% intact
    const passportRow = store.rows.get('indian-passport');
    expect(passportRow?.titleEn).toBe('Indian Passport (Admin Custom Title)');
    expect(passportRow?.lastVerifiedAt.toISOString()).toBe(editedTimestamp.toISOString());

    const panRow = store.rows.get('pan-card');
    expect(panRow?.isActive).toBe(false);
    expect(panRow?.titleEn).toBe('PAN Card (Temporarily Disabled by Admin)');

    // Newly reconciled service is active and present
    const digilockerRow = store.rows.get('digilocker-setup');
    expect(digilockerRow?.isActive).toBe(true);
    expect(digilockerRow?.category).toBe('IDENTITY');

    // Second run: 0 inserts, 50 preserved, 0 duplicates
    const secondRun = await reconcileMissingServices(store.client, SEED_SERVICES);
    expect(secondRun.inserted).toHaveLength(0);
    expect(secondRun.preserved).toHaveLength(50);
    expect(store.rows.size).toBe(50);
    expect(store.getUpsertCalls()).toBe(48);
  });
});
