import { describe, expect, it } from 'vitest';
import type { Prisma } from '@prisma/client';
import { SEED_SERVICES } from '../prisma/seedData.js';
import {
  assertDisposableTestEnv,
  runDisposableSeedVerification,
  type DisposableSeedDbClient,
} from '../prisma/verifyDisposableSeed.js';

interface MemoryRow {
  id: string;
  slug: string;
  titleEn: string;
  lastVerifiedAt: Date;
  isActive: boolean;
}

function createMemoryDisposableDb(corruptOnSecondUpsert = false) {
  const rows = new Map<string, MemoryRow>(
    SEED_SERVICES.map((svc, idx) => [
      svc.slug,
      {
        id: `cuid-${idx + 1}`,
        slug: svc.slug,
        titleEn: svc.titleEn,
        lastVerifiedAt: svc.lastVerifiedAt,
        isActive: true,
      },
    ]),
  );

  const client: DisposableSeedDbClient = {
    service: {
      findMany: async () => [...rows.values()].map((r) => ({ ...r })),
      upsert: async (args: {
        where: { slug: string };
        create: Prisma.ServiceCreateInput;
        update: Prisma.ServiceUpdateInput;
      }) => {
        const existing = rows.get(args.where.slug);
        if (existing) {
          if (corruptOnSecondUpsert) {
            existing.titleEn = 'CORRUPTED';
          }
          return existing;
        }
        const created: MemoryRow = {
          id: `cuid-new-${rows.size + 1}`,
          slug: args.create.slug,
          titleEn: args.create.titleEn,
          lastVerifiedAt:
            args.create.lastVerifiedAt instanceof Date
              ? args.create.lastVerifiedAt
              : new Date(String(args.create.lastVerifiedAt)),
          isActive: args.create.isActive ?? true,
        };
        rows.set(created.slug, created);
        return created;
      },
      update: async (args) => {
        const existing = rows.get(args.where.slug);
        if (!existing) throw new Error(`Missing slug ${args.where.slug}`);
        if (args.data.titleEn !== undefined) existing.titleEn = args.data.titleEn;
        if (args.data.lastVerifiedAt !== undefined) existing.lastVerifiedAt = args.data.lastVerifiedAt;
        if (args.data.isActive !== undefined) existing.isActive = args.data.isActive;
        return existing;
      },
    },
  };

  return { client, rows };
}

describe('B-FIX-04 — Disposable DB Seed Verification Safeguard & Restoration', () => {
  it('refuses to run unless NODE_ENV=test, CIVICEASE_DISPOSABLE_DB_TEST=1, and DATABASE_URL are set', () => {
    expect(() => assertDisposableTestEnv({ NODE_ENV: 'development' })).toThrow(/Refusing to run/i);
    expect(() =>
      assertDisposableTestEnv({ NODE_ENV: 'production', CIVICEASE_DISPOSABLE_DB_TEST: '1' }),
    ).toThrow(/Refusing to run/i);
    expect(() =>
      assertDisposableTestEnv({ NODE_ENV: 'test', DATABASE_URL: 'postgresql://localhost/test' }),
    ).toThrow(/Refusing to run/i);
    expect(() =>
      assertDisposableTestEnv({ NODE_ENV: 'test', CIVICEASE_DISPOSABLE_DB_TEST: '1' }),
    ).toThrow(/DATABASE_URL/i);

    expect(() =>
      assertDisposableTestEnv({
        NODE_ENV: 'test',
        CIVICEASE_DISPOSABLE_DB_TEST: '1',
        DATABASE_URL: 'postgresql://ephemeral:ephemeral@127.0.0.1:5432/ephemeral_test',
      }),
    ).not.toThrow();
  });

  it('verifies 50 services, stable IDs, edit/inactive preservation, and restores synthetic fixtures cleanly', async () => {
    const { client, rows } = createMemoryDisposableDb();
    const originalPassportTitle = rows.get('indian-passport')?.titleEn;

    const summary = await runDisposableSeedVerification(client, SEED_SERVICES);
    expect(summary).toEqual({
      initialCount: 50,
      afterSecondSeedCount: 50,
      stableIdsVerified: 50,
      editedTitlePreserved: true,
      editedTimestampPreserved: true,
      inactiveStatePreserved: true,
      restoredCleanly: true,
    });

    // Synthetic edits were restored to canonical state for subsequent API tests
    expect(rows.get('indian-passport')?.titleEn).toBe(originalPassportTitle);
    expect(rows.get('pan-card')?.isActive).toBe(true);
  });

  it('restores synthetic fixture changes even when an assertion fails mid-verification', async () => {
    const { client, rows } = createMemoryDisposableDb();
    const originalPassportTitle = rows.get('indian-passport')?.titleEn;

    // Simulate a broken database where a record is missing on the second findMany
    let findCalls = 0;
    const origFindMany = client.service.findMany;
    client.service.findMany = async (args) => {
      findCalls += 1;
      const list = await origFindMany(args);
      return findCalls === 3 ? list.slice(0, 49) : list;
    };

    await expect(runDisposableSeedVerification(client, SEED_SERVICES)).rejects.toThrow(
      /Expected 50 services after second seed/i,
    );

    // Cleanup ran in finally despite failure
    expect(rows.get('indian-passport')?.titleEn).toBe(originalPassportTitle);
    expect(rows.get('pan-card')?.isActive).toBe(true);
  });
});
