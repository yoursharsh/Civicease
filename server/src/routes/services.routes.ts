import { Router } from 'express';
import { z } from 'zod';
import { getService, listServices } from '../controllers/services.controller.js';
import { validate } from '../middleware/validate.js';

const listQuerySchema = z.object({
  search: z.string().max(120).optional(),
  category: z
    .enum(['IDENTITY', 'TRANSPORT', 'CERTIFICATES', 'SCHOLARSHIPS', 'WELFARE', 'HEALTHCARE'])
    .optional(),
});

const slugParamSchema = z.object({
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
});

export const servicesRouter = Router();

servicesRouter.get('/', validate({ query: listQuerySchema }), listServices);
servicesRouter.get('/:slug', validate({ params: slugParamSchema }), getService);
