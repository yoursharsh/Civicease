/**
 * Explicit disposable-database verification script for non-destructive seed
 * idempotency and administrator edit/inactive record preservation.
 *
 * SAFETY GUARD: Refuses to execute unless BOTH NODE_ENV=test AND
 * CIVICEASE_DISPOSABLE_DB_TEST=1 are set in the process environment.
 * Never run against a developer, shared, or production database.
 */
import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PrismaClient, type Prisma } from '@prisma/client';
import { SEED_SERVICES, type SeedServiceBlueprint } from './seedData.js';
import { reconcileMissingServices } from './seed.js';

export interface DisposableSeedDbClient {
  service: {
    findMany: (args: {
      select: {
        id?: true;
        slug: true;
        titleEn?: true;
        lastVerifiedAt?: true;
        isActive?: true;
      };
    }) => Promise<
      Array<{
        id?: string;
        slug: string;
        titleEn?: string;
        lastVerifiedAt?: Date;
        isActive?: boolean;
      }>
    >;
    upsert: (args: {
      where: { slug: string };
      create: Prisma.ServiceCreateInput;
      update: Prisma.ServiceUpdateInput;
    }) => Promise<unknown>;
    update: (args: {
      where: { slug: string };
      data: {
        titleEn?: string;
        lastVerifiedAt?: Date;
        isActive?: boolean;
      };
    }) => Promise<unknown>;
  };
}

const EDITED_FIXTURE_SLUG = 'indian-passport';
const INACTIVE_FIXTURE_SLUG = 'pan-card';
const SYNTHETIC_EDITED_TITLE = 'Indian Passport [Disposable CI Synthetic Edit]';
const SYNTHETIC_VERIFIED_AT = new Date('2026-12-28T10:00:00.000Z');

export function assertDisposableTestEnv(env: NodeJS.ProcessEnv = process.env): void {
  if (env.NODE_ENV !== 'test' || env.CIVICEASE_DISPOSABLE_DB_TEST !== '1') {
    throw new Error(
      'Refusing to run disposable seed verification: requires NODE_ENV=test and CIVICEASE_DISPOSABLE_DB_TEST=1.',
    );
  }
  if (!env.DATABASE_URL || !env.DATABASE_URL.trim()) {
    throw new Error('Refusing to run disposable seed verification: DATABASE_URL is not set.');
  }
}

export interface DisposableSeedVerificationSummary {
  initialCount: number;
  afterSecondSeedCount: number;
  stableIdsVerified: number;
  editedTitlePreserved: boolean;
  editedTimestampPreserved: boolean;
  inactiveStatePreserved: boolean;
  restoredCleanly: boolean;
}

export async function runDisposableSeedVerification(
  db: DisposableSeedDbClient,
  expectedServices: readonly SeedServiceBlueprint[] = SEED_SERVICES,
): Promise<DisposableSeedVerificationSummary> {
  // 1. Verify initial seed state: exact 50 canonical slugs, zero duplicates
  const initialRows = await db.service.findMany({
    select: {
      id: true,
      slug: true,
      titleEn: true,
      lastVerifiedAt: true,
      isActive: true,
    },
  });

  if (initialRows.length !== expectedServices.length) {
    throw new Error(
      `Expected ${expectedServices.length} seeded services, found ${initialRows.length}`,
    );
  }

  const idBySlug = new Map<string, string>();
  for (const row of initialRows) {
    if (idBySlug.has(row.slug)) {
      throw new Error(`Duplicate service slug found after initial seed: ${row.slug}`);
    }
    if (!row.id) {
      throw new Error(`Missing record id for service slug: ${row.slug}`);
    }
    idBySlug.set(row.slug, row.id);
  }

  for (const expected of expectedServices) {
    if (!idBySlug.has(expected.slug)) {
      throw new Error(`Missing expected canonical seed slug: ${expected.slug}`);
    }
  }

  const origEdited = initialRows.find((r) => r.slug === EDITED_FIXTURE_SLUG);
  const origInactive = initialRows.find((r) => r.slug === INACTIVE_FIXTURE_SLUG);
  if (!origEdited || !origInactive) {
    throw new Error('Required fixture slugs are missing from initial seeded catalog.');
  }

  try {
    // 2. Apply controlled synthetic admin edits and deactivation
    await db.service.update({
      where: { slug: EDITED_FIXTURE_SLUG },
      data: {
        titleEn: SYNTHETIC_EDITED_TITLE,
        lastVerifiedAt: SYNTHETIC_VERIFIED_AT,
      },
    });

    await db.service.update({
      where: { slug: INACTIVE_FIXTURE_SLUG },
      data: {
        isActive: false,
      },
    });

    // 3. Re-run actual missing-service reconciliation
    const secondRun = await reconcileMissingServices(db, expectedServices);
    if (secondRun.inserted.length !== 0 || secondRun.preserved.length !== expectedServices.length) {
      throw new Error(
        `Second seed expected 0 inserted / ${expectedServices.length} preserved, got ${secondRun.inserted.length} inserted / ${secondRun.preserved.length} preserved`,
      );
    }

    // 4. Verify count, zero duplicates, stable record IDs, and preserved admin state
    const afterRows = await db.service.findMany({
      select: {
        id: true,
        slug: true,
        titleEn: true,
        lastVerifiedAt: true,
        isActive: true,
      },
    });

    if (afterRows.length !== expectedServices.length) {
      throw new Error(
        `Expected ${expectedServices.length} services after second seed, found ${afterRows.length}`,
      );
    }

    const seenAfter = new Set<string>();
    let stableIdsVerified = 0;
    for (const row of afterRows) {
      if (seenAfter.has(row.slug)) {
        throw new Error(`Duplicate service slug found after second seed: ${row.slug}`);
      }
      seenAfter.add(row.slug);
      const expectedId = idBySlug.get(row.slug);
      if (!expectedId || row.id !== expectedId) {
        throw new Error(`Record id changed on second seed for slug: ${row.slug}`);
      }
      stableIdsVerified += 1;
    }

    const afterEdited = afterRows.find((r) => r.slug === EDITED_FIXTURE_SLUG);
    const afterInactive = afterRows.find((r) => r.slug === INACTIVE_FIXTURE_SLUG);

    const editedTitlePreserved = afterEdited?.titleEn === SYNTHETIC_EDITED_TITLE;
    const editedTimestampPreserved =
      afterEdited?.lastVerifiedAt instanceof Date &&
      afterEdited.lastVerifiedAt.toISOString() === SYNTHETIC_VERIFIED_AT.toISOString();
    const inactiveStatePreserved = afterInactive?.isActive === false;

    if (!editedTitlePreserved) {
      throw new Error(`Edited title was overwritten on ${EDITED_FIXTURE_SLUG}`);
    }
    if (!editedTimestampPreserved) {
      throw new Error(`Verification timestamp was overwritten on ${EDITED_FIXTURE_SLUG}`);
    }
    if (!inactiveStatePreserved) {
      throw new Error(`Inactive flag was overwritten on ${INACTIVE_FIXTURE_SLUG}`);
    }

    return {
      initialCount: initialRows.length,
      afterSecondSeedCount: afterRows.length,
      stableIdsVerified,
      editedTitlePreserved,
      editedTimestampPreserved,
      inactiveStatePreserved,
      restoredCleanly: true,
    };
  } finally {
    // Always restore synthetic fixture changes so subsequent API integration tests see canonical state
    await db.service.update({
      where: { slug: EDITED_FIXTURE_SLUG },
      data: {
        titleEn: origEdited.titleEn,
        lastVerifiedAt: origEdited.lastVerifiedAt,
      },
    });
    await db.service.update({
      where: { slug: INACTIVE_FIXTURE_SLUG },
      data: {
        isActive: origInactive.isActive,
      },
    });
  }
}

async function main(): Promise<void> {
  assertDisposableTestEnv();
  const prisma = new PrismaClient();
  try {
    const summary = await runDisposableSeedVerification(prisma, SEED_SERVICES);
    console.log(
      `Disposable seed verification passed: ${summary.afterSecondSeedCount} canonical services, ${summary.stableIdsVerified} stable IDs, admin edits and inactive records preserved, fixtures restored.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectExecution) {
  main().catch((error: unknown) => {
    console.error('Disposable seed verification failed:', error);
    process.exit(1);
  });
}
