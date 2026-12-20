import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

function isUniqueConstraintError(err: unknown): boolean {
  return (
    (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') ||
    (typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code?: unknown }).code === 'P2002')
  );
}

export async function listUserProgress(userId: string) {
  return prisma.userProgress.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function upsertUserProgress(
  userId: string,
  serviceSlug: string,
  input: {
    answersJson: Record<string, string>;
    checkedDocIds: string[];
    clientUpdatedAt?: string;
  },
) {
  const service = await prisma.service.findUnique({
    where: { slug: serviceSlug },
    select: { slug: true, isActive: true },
  });
  if (!service || !service.isActive) {
    throw new AppError(404, `Service '${serviceSlug}' not found`);
  }

  const incomingDate = input.clientUpdatedAt ? new Date(input.clientUpdatedAt) : new Date();
  const uniqueChecked = Array.from(new Set(input.checkedDocIds));
  const answers = input.answersJson as Prisma.InputJsonValue;

  const applyConditionalUpdate = () =>
    prisma.userProgress.updateMany({
      where: {
        userId,
        serviceSlug,
        updatedAt: { lte: incomingDate },
      },
      data: {
        answersJson: answers,
        checkedDocIds: uniqueChecked,
        updatedAt: incomingDate,
      },
    });

  // 1. Atomic conditional update evaluated by PostgreSQL under a row-level lock
  const updated = await applyConditionalUpdate();
  if (updated.count > 0) {
    return prisma.userProgress.findUniqueOrThrow({
      where: { userId_serviceSlug: { userId, serviceSlug } },
    });
  }

  // 2. count === 0 -> either row does not exist yet, a newer row exists, or an older row was inserted mid-flight
  const existing = await prisma.userProgress.findUnique({
    where: { userId_serviceSlug: { userId, serviceSlug } },
  });
  if (existing) {
    if (existing.updatedAt.getTime() > incomingDate.getTime()) {
      return existing;
    }
    await applyConditionalUpdate();
    return prisma.userProgress.findUniqueOrThrow({
      where: { userId_serviceSlug: { userId, serviceSlug } },
    });
  }

  // 3. No row existed: attempt atomic create; if a concurrent insert raced (P2002), re-run conditional updateMany
  try {
    return await prisma.userProgress.create({
      data: {
        userId,
        serviceSlug,
        answersJson: answers,
        checkedDocIds: uniqueChecked,
        updatedAt: incomingDate,
      },
    });
  } catch (err) {
    if (!isUniqueConstraintError(err)) {
      throw err;
    }

    await applyConditionalUpdate();
    return prisma.userProgress.findUniqueOrThrow({
      where: { userId_serviceSlug: { userId, serviceSlug } },
    });
  }
}
