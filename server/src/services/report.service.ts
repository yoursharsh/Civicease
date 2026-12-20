import type { ReportIssueType, ReportStatus } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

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

export async function listOutdatedReports(status?: ReportStatus) {
  return prisma.outdatedReport.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: 'desc' },
    include: {
      service: {
        select: { slug: true, titleEn: true, titleTe: true },
      },
    },
  });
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
