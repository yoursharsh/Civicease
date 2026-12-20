import { Router } from 'express';
import { z } from 'zod';
import {
  createService,
  listReports,
  listServicesAdmin,
  updateReportStatus,
  updateService,
} from '../controllers/admin.controller.js';
import { requireAdmin } from '../middleware/auth.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';

const categoryEnum = z.enum([
  'IDENTITY',
  'TRANSPORT',
  'CERTIFICATES',
  'SCHOLARSHIPS',
  'WELFARE',
  'HEALTHCARE',
]);

const createServiceSchema = z
  .object({
    slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
    category: categoryEnum,
    titleEn: z.string().min(2).max(160),
    titleTe: z.string().min(2).max(160),
    summaryEn: z.string().min(10).max(500),
    summaryTe: z.string().min(10).max(500),
    officialPortalUrl: z.string().url(),
    estimatedTimeEn: z.string().min(2).max(160),
    estimatedTimeTe: z.string().min(2).max(160),
    feesJson: z.array(z.record(z.string(), z.unknown())).min(1),
    decisionTreeJson: z.array(z.record(z.string(), z.unknown())).min(1),
    stepsJson: z.array(z.record(z.string(), z.unknown())).min(1),
    documentsJson: z.array(z.record(z.string(), z.unknown())).min(1),
    rejectionTrapsJson: z.array(z.record(z.string(), z.unknown())).min(1),
    searchAliases: z.array(z.string().min(1).max(80)).max(50).optional(),
    lastVerifiedAt: z.string().datetime().optional(),
    isActive: z.boolean().optional(),
  })
  .strict();

const updateServiceSchema = createServiceSchema
  .omit({ slug: true })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

const slugParamSchema = z.object({
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
});

const reportQuerySchema = z.object({
  status: z.enum(['OPEN', 'REVIEWED', 'RESOLVED']).optional(),
});

const reportStatusSchema = z
  .object({
    status: z.enum(['OPEN', 'REVIEWED', 'RESOLVED']),
  })
  .strict();

export const adminRouter = Router();

adminRouter.use(authRateLimiter, requireAdmin);
adminRouter.get('/services', listServicesAdmin);
adminRouter.post('/services', validate({ body: createServiceSchema }), createService);
adminRouter.patch(
  '/services/:slug',
  validate({ params: slugParamSchema, body: updateServiceSchema }),
  updateService,
);
adminRouter.get('/reports', validate({ query: reportQuerySchema }), listReports);
adminRouter.patch(
  '/reports/:id',
  validate({ params: z.object({ id: z.string().min(1) }), body: reportStatusSchema }),
  updateReportStatus,
);
