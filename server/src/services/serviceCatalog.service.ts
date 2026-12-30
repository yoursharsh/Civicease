import type { Prisma, ServiceCategory } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { filterAndRankServices } from '../lib/smartSearch.js';
import { AppError } from '../middleware/errorHandler.js';
import type {
  DecisionQuestion,
  FeeTier,
  RejectionTrap,
  ServiceDocument,
  ServiceStep,
} from '../types/service.js';
import { findBlueprintConditionErrors } from '../validation/serviceBlueprint.schema.js';

export interface ListServicesFilter {
  search?: string;
  category?: ServiceCategory;
}

export async function listActiveServices(filter: ListServicesFilter) {
  const where: Prisma.ServiceWhereInput = { isActive: true };

  if (filter.category) {
    where.category = filter.category;
  }

  const rows = await prisma.service.findMany({
    where,
    orderBy: [{ category: 'asc' }, { titleEn: 'asc' }],
    select: {
      id: true,
      slug: true,
      category: true,
      titleEn: true,
      titleTe: true,
      summaryEn: true,
      summaryTe: true,
      officialPortalUrl: true,
      estimatedTimeEn: true,
      estimatedTimeTe: true,
      feesJson: true,
      searchAliases: true,
      lastVerifiedAt: true,
      isActive: true,
    },
  });

  // Return only lightweight fee amounts on the list endpoint to keep 1G/2G payloads tiny
  const summaries = rows.map((row) => ({
    ...row,
    feesJson: Array.isArray(row.feesJson)
      ? (row.feesJson as Array<{ amountInr?: unknown }>)
          .filter((f) => typeof f?.amountInr === 'number')
          .map((f) => ({ amountInr: f.amountInr as number }))
      : [],
  }));

  return filter.search?.trim() ? filterAndRankServices(summaries, filter.search) : summaries;
}

export async function getServiceBySlug(slug: string, includeInactive = false) {
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service || (!includeInactive && !service.isActive)) {
    throw new AppError(404, `Service '${slug}' not found`);
  }
  return service;
}

export async function listAllServicesAdmin() {
  return prisma.service.findMany({
    orderBy: [{ category: 'asc' }, { titleEn: 'asc' }],
  });
}

export async function createService(data: Prisma.ServiceCreateInput) {
  return prisma.service.create({ data });
}

export async function updateServiceBySlug(slug: string, data: Prisma.ServiceUpdateInput) {
  const existing = await prisma.service.findUnique({
    where: { slug },
    select: {
      id: true,
      decisionTreeJson: true,
      feesJson: true,
      documentsJson: true,
      stepsJson: true,
      rejectionTrapsJson: true,
    },
  });
  if (!existing) {
    throw new AppError(404, `Service '${slug}' not found`);
  }

  const touchesBlueprint =
    data.decisionTreeJson !== undefined ||
    data.feesJson !== undefined ||
    data.documentsJson !== undefined ||
    data.stepsJson !== undefined ||
    data.rejectionTrapsJson !== undefined;

  if (touchesBlueprint) {
    const mergedIssues = findBlueprintConditionErrors({
      decisionTreeJson: (data.decisionTreeJson ?? existing.decisionTreeJson) as unknown as DecisionQuestion[],
      feesJson: (data.feesJson ?? existing.feesJson) as unknown as FeeTier[],
      documentsJson: (data.documentsJson ?? existing.documentsJson) as unknown as ServiceDocument[],
      stepsJson: (data.stepsJson ?? existing.stepsJson) as unknown as ServiceStep[],
      rejectionTrapsJson: (data.rejectionTrapsJson ?? existing.rejectionTrapsJson) as unknown as RejectionTrap[],
    });
    if (mergedIssues.length > 0) {
      throw new AppError(400, 'Blueprint condition validation failed', mergedIssues);
    }
  }

  return prisma.service.update({ where: { slug }, data });
}
