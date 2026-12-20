import type { Request, Response } from 'express';
import * as progressService from '../services/progress.service.js';

export async function getProgress(req: Request, res: Response): Promise<void> {
  const progress = await progressService.listUserProgress(req.user!.userId);
  res.json({ progress });
}

export async function saveProgress(req: Request, res: Response): Promise<void> {
  const record = await progressService.upsertUserProgress(
    req.user!.userId,
    String(req.params.slug),
    req.body,
  );
  res.json({ progress: record });
}
