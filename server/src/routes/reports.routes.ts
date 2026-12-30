import { Router } from 'express';
import { z } from 'zod';
import { submitReport } from '../controllers/reports.controller.js';
import { reportRateLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';

const createReportSchema = z
  .object({
    serviceSlug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
    issueType: z.enum(['FEE_CHANGED', 'DOC_CHANGED', 'BROKEN_LINK', 'OTHER']),
    description: z
      .string()
      .trim()
      .min(10, 'Please include at least 10 characters of detail')
      .max(1000, 'Description must be 1000 characters or fewer'),
    reporterEmail: z.string().trim().email().max(160).optional().or(z.literal('')),
  })
  .strict();

export const reportsRouter = Router();

reportsRouter.post('/', reportRateLimiter, validate({ body: createReportSchema }), submitReport);
