import type { Request, Response } from 'express';
import * as reportService from '../services/report.service.js';

export async function submitReport(req: Request, res: Response): Promise<void> {
  const report = await reportService.createOutdatedReport(req.body);
  res.status(201).json({ report });
}
