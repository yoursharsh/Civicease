import express, { Router } from 'express';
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
import {
  createServiceSchema,
  updateServiceSchema,
} from '../validation/serviceBlueprint.schema.js';

const adminServiceJsonParser = express.json({ limit: '32kb' });

const slugParamSchema = z.object({
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
});

export const reportQuerySchema = z
  .object({
    status: z.enum(['OPEN', 'REVIEWED', 'RESOLVED']).optional(),
    limit: z
      .string()
      .regex(/^\d+$/, 'limit must be an integer between 1 and 100')
      .transform(Number)
      .pipe(z.number().int().min(1).max(100))
      .optional(),
    cursor: z.string().min(1).max(200).optional(),
  })
  .strict();

const reportStatusSchema = z
  .object({
    status: z.enum(['OPEN', 'REVIEWED', 'RESOLVED']),
  })
  .strict();

export const adminRouter = Router();

adminRouter.use(authRateLimiter, requireAdmin);
adminRouter.get('/services', listServicesAdmin);
adminRouter.post(
  '/services',
  adminServiceJsonParser,
  validate({ body: createServiceSchema }),
  createService,
);
adminRouter.patch(
  '/services/:slug',
  adminServiceJsonParser,
  validate({ params: slugParamSchema, body: updateServiceSchema }),
  updateService,
);
adminRouter.get('/reports', validate({ query: reportQuerySchema }), listReports);
adminRouter.patch(
  '/reports/:id',
  validate({ params: z.object({ id: z.string().min(1) }), body: reportStatusSchema }),
  updateReportStatus,
);
