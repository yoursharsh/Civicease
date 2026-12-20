import type { Request, Response } from 'express';
import type { ServiceCategory } from '@prisma/client';
import * as catalogService from '../services/serviceCatalog.service.js';

const PUBLIC_CACHE_HEADER = 'public, max-age=300, stale-while-revalidate=86400';

export async function listServices(_req: Request, res: Response): Promise<void> {
  const query = (res.locals.query ?? {}) as {
    search?: string;
    category?: ServiceCategory;
  };
  const services = await catalogService.listActiveServices({
    search: query.search,
    category: query.category,
  });
  res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
  res.json({ services });
}

export async function getService(req: Request, res: Response): Promise<void> {
  const service = await catalogService.getServiceBySlug(String(req.params.slug));
  res.setHeader('Cache-Control', PUBLIC_CACHE_HEADER);
  res.json({ service });
}
