import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient, type Prisma } from '@prisma/client';
import { SEED_SERVICES } from './seedData.js';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding CivicEase database (idempotent upsert)...');

  for (const svc of SEED_SERVICES) {
    const payload = {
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

    await prisma.service.upsert({
      where: { slug: svc.slug },
      create: { slug: svc.slug, ...payload },
      update: payload,
    });
    console.log(`  ✓ Upserted service: ${svc.slug}`);
  }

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
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
