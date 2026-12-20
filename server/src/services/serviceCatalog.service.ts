import type { Prisma, ServiceCategory } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { filterAndRankServices } from '../lib/smartSearch.js';
import { AppError } from '../middleware/errorHandler.js';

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
  const exists = await prisma.service.findUnique({ where: { slug }, select: { id: true } });
  if (!exists) {
    throw new AppError(404, `Service '${slug}' not found`);
  }
  return prisma.service.update({ where: { slug }, data });
}
