import type { Request, Response } from 'express';
import type { Prisma, ReportStatus } from '@prisma/client';
import * as catalogService from '../services/serviceCatalog.service.js';
import * as reportService from '../services/report.service.js';

export async function listServicesAdmin(_req: Request, res: Response): Promise<void> {
  const services = await catalogService.listAllServicesAdmin();
  res.json({ services });
}

export async function createService(req: Request, res: Response): Promise<void> {
  const body = req.body as Prisma.ServiceCreateInput & { lastVerifiedAt?: string | Date };
  const service = await catalogService.createService({
    ...body,
    lastVerifiedAt: body.lastVerifiedAt ? new Date(body.lastVerifiedAt) : new Date(),
  });
  res.status(201).json({ service });
}

export async function updateService(req: Request, res: Response): Promise<void> {
  const body = req.body as Prisma.ServiceUpdateInput & { lastVerifiedAt?: string | Date };
  const updateData: Prisma.ServiceUpdateInput = { ...body };
  if (body.lastVerifiedAt) {
    updateData.lastVerifiedAt = new Date(body.lastVerifiedAt);
  }
  const service = await catalogService.updateServiceBySlug(String(req.params.slug), updateData);
  res.json({ service });
}

export async function listReports(_req: Request, res: Response): Promise<void> {
  const query = (res.locals.query ?? {}) as {
    status?: ReportStatus;
    limit?: number;
    cursor?: string;
  };
  const result = await reportService.listOutdatedReports(query);
  res.json(result);
}

export async function updateReportStatus(req: Request, res: Response): Promise<void> {
  const report = await reportService.updateOutdatedReportStatus(
    String(req.params.id),
    req.body.status as ReportStatus,
  );
  res.json({ report });
}
