import type { Prisma, ReportIssueType, ReportStatus } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export const DEFAULT_REPORTS_PAGE_LIMIT = 25;
export const MAX_REPORTS_PAGE_LIMIT = 100;

export interface ReportCursorPayload {
  createdAt: string;
  id: string;
}

export interface ListReportsOptions {
  status?: ReportStatus;
  limit?: number;
  cursor?: string;
}

export interface PaginatedReportsResult<T> {
  reports: T[];
  pagination: {
    limit: number;
    hasMore: boolean;
    nextCursor: string | null;
  };
}

export function encodeReportCursor(row: { createdAt: Date; id: string }): string {
  const payload: ReportCursorPayload = {
    createdAt: row.createdAt.toISOString(),
    id: row.id,
  };
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
}

export function decodeReportCursor(rawCursor: string): { createdAt: Date; id: string } {
  try {
    const decoded = Buffer.from(rawCursor, 'base64url').toString('utf8');
    const parsed: unknown = JSON.parse(decoded);
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      Array.isArray(parsed) ||
      typeof (parsed as { createdAt?: unknown }).createdAt !== 'string' ||
      typeof (parsed as { id?: unknown }).id !== 'string'
    ) {
      throw new AppError(400, 'Invalid pagination cursor');
    }
    const id = (parsed as { id: string }).id.trim();
    const createdAt = new Date((parsed as { createdAt: string }).createdAt);
    if (!id || Number.isNaN(createdAt.getTime())) {
      throw new AppError(400, 'Invalid pagination cursor');
    }
    return { createdAt, id };
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(400, 'Invalid pagination cursor');
  }
}

export async function createOutdatedReport(input: {
  serviceSlug: string;
  issueType: ReportIssueType;
  description: string;
  reporterEmail?: string;
}) {
  const service = await prisma.service.findUnique({
    where: { slug: input.serviceSlug },
    select: { slug: true },
  });
  if (!service) {
    throw new AppError(404, `Service '${input.serviceSlug}' not found`);
  }

  return prisma.outdatedReport.create({
    data: {
      serviceSlug: input.serviceSlug,
      issueType: input.issueType,
      description: input.description.trim(),
      reporterEmail: input.reporterEmail?.trim() || null,
    },
  });
}

export async function listOutdatedReports(options: ListReportsOptions = {}) {
  const limit = Math.min(
    Math.max(options.limit ?? DEFAULT_REPORTS_PAGE_LIMIT, 1),
    MAX_REPORTS_PAGE_LIMIT,
  );

  const andFilters: Prisma.OutdatedReportWhereInput[] = [];
  if (options.status) {
    andFilters.push({ status: options.status });
  }
  if (options.cursor) {
    const { createdAt, id } = decodeReportCursor(options.cursor);
    andFilters.push({
      OR: [
        { createdAt: { lt: createdAt } },
        { createdAt, id: { lt: id } },
      ],
    });
  }

  const where: Prisma.OutdatedReportWhereInput | undefined =
    andFilters.length > 0 ? { AND: andFilters } : undefined;

  const rows = await prisma.outdatedReport.findMany({
    where,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: limit + 1,
    include: {
      service: {
        select: { slug: true, titleEn: true, titleTe: true },
      },
    },
  });

  const hasMore = rows.length > limit;
  const reports = hasMore ? rows.slice(0, limit) : rows;
  const lastReport = reports[reports.length - 1];
  const nextCursor = hasMore && lastReport ? encodeReportCursor(lastReport) : null;

  return {
    reports,
    pagination: {
      limit,
      hasMore,
      nextCursor,
    },
  };
}

export async function updateOutdatedReportStatus(id: string, status: ReportStatus) {
  const existing = await prisma.outdatedReport.findUnique({ where: { id }, select: { id: true } });
  if (!existing) {
    throw new AppError(404, 'Report not found');
  }
  return prisma.outdatedReport.update({
    where: { id },
    data: { status },
  });
}
