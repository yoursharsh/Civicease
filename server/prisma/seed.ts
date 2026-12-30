import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import { PrismaClient, type Prisma } from '@prisma/client';
import { SEED_SERVICES, type SeedServiceBlueprint } from './seedData.js';

export interface ServiceSeedClient {
  service: {
    findMany: (args: { select: { slug: true } }) => Promise<Array<{ slug: string }>>;
    upsert: (args: {
      where: { slug: string };
      create: Prisma.ServiceCreateInput;
      update: Prisma.ServiceUpdateInput;
    }) => Promise<unknown>;
  };
}

export interface ReconcileServicesResult {
  inserted: string[];
  preserved: string[];
}

/**
 * Safely reconciles missing canonical services without overwriting existing
 * records, admin edits, verification timestamps, or intentionally inactive rows.
 */
export async function reconcileMissingServices(
  prismaClient: ServiceSeedClient,
  services: readonly SeedServiceBlueprint[] = SEED_SERVICES,
): Promise<ReconcileServicesResult> {
  const existingRows = await prismaClient.service.findMany({
    select: { slug: true },
  });
  const existingSlugs = new Set(existingRows.map((row) => row.slug));

  const inserted: string[] = [];
  const preserved: string[] = [];

  for (const svc of services) {
    if (existingSlugs.has(svc.slug)) {
      preserved.push(svc.slug);
      continue;
    }

    const createData: Prisma.ServiceCreateInput = {
      slug: svc.slug,
      category: svc.category,
      titleEn: svc.titleEn,
      titleTe: svc.titleTe,
      summaryEn: svc.summaryEn,
      summaryTe: svc.summaryTe,
      officialPortalUrl: svc.officialPortalUrl,
      estimatedTimeEn: svc.estimatedTimeEn,
      estimatedTimeTe: svc.estimatedTimeTe,
      feesJson: svc.feesJson as unknown as Prisma.InputJsonValue,
      decisionTreeJson: svc.decisionTreeJson as unknown as Prisma.InputJsonValue,
      stepsJson: svc.stepsJson as unknown as Prisma.InputJsonValue,
      documentsJson: svc.documentsJson as unknown as Prisma.InputJsonValue,
      rejectionTrapsJson: svc.rejectionTrapsJson as unknown as Prisma.InputJsonValue,
      searchAliases: svc.searchAliases,
      lastVerifiedAt: svc.lastVerifiedAt,
      isActive: true,
    };

    // No-op update guarantees idempotency under concurrency while preserving
    // existing admin edits, lastVerifiedAt, and isActive: false state.
    await prismaClient.service.upsert({
      where: { slug: svc.slug },
      create: createData,
      update: {},
    });

    existingSlugs.add(svc.slug);
    inserted.push(svc.slug);
  }

  return { inserted, preserved };
}

async function main() {
  const prisma = new PrismaClient();
  try {
    console.log('Reconciling CivicEase database catalog (non-destructive, idempotent)...');

    const { inserted, preserved } = await reconcileMissingServices(prisma, SEED_SERVICES);
    for (const slug of inserted) {
      console.log(`  + Inserted missing service: ${slug}`);
    }
    console.log(
      `  ✓ Catalog reconciliation: ${inserted.length} inserted, ${preserved.length} existing preserved.`,
    );

    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@civicease.in').trim().toLowerCase();
    const envAdminPassword = process.env.ADMIN_PASSWORD?.trim();
    if (process.env.NODE_ENV === 'production' && !envAdminPassword) {
      throw new Error('ADMIN_PASSWORD environment variable is required when seeding in production.');
    }
    // DEV-ONLY fallback password; never used when NODE_ENV=production
    const adminPassword = envAdminPassword || 'ChangeMeAdmin123!';
    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await prisma.user.upsert({
      where: { email: adminEmail },
      create: {
        email: adminEmail,
        passwordHash,
        name: 'CivicEase Admin',
        role: 'ADMIN',
        preferredLang: 'en',
      },
      update: {
        role: 'ADMIN',
      },
    });
    console.log(`  ✓ Ensured admin user: ${adminEmail}`);

    const total = await prisma.service.count();
    console.log(`Seed complete. Total services in DB: ${total}`);
  } finally {
    await prisma.$disconnect();
  }
}

function isDirectCliRun(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  return path.resolve(entry) === path.resolve(fileURLToPath(import.meta.url));
}

if (isDirectCliRun()) {
  main().catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  });
}
