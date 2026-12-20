import { Router } from 'express';
import { z } from 'zod';
import { getProgress, saveProgress } from '../controllers/progress.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const slugParamSchema = z.object({
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
});

const progressBodySchema = z
  .object({
    answersJson: z.record(z.string().max(60), z.string().max(100)).default({}),
    checkedDocIds: z.array(z.string().min(1).max(100)).max(100).default([]),
    clientUpdatedAt: z.string().datetime().optional(),
  })
  .strict();

export const progressRouter = Router();

progressRouter.use(requireAuth);
progressRouter.get('/', getProgress);
progressRouter.put(
  '/:slug',
  validate({ params: slugParamSchema, body: progressBodySchema }),
  saveProgress,
);
