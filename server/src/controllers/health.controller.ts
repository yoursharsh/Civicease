import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

export async function getHealth(_req: Request, res: Response): Promise<void> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status: 'ok',
      db: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch {
    res.status(503).json({
      status: 'degraded',
      db: 'disconnected',
      timestamp: new Date().toISOString(),
    });
  }
}

export async function getReadiness(_req: Request, res: Response): Promise<void> {
  const timestamp = new Date().toISOString();
  try {
    const [totalServices, activeServices] = await Promise.all([
      prisma.service.count(),
      prisma.service.count({ where: { isActive: true } }),
    ]);

    if (totalServices === 0) {
      res.status(503).json({
        status: 'not_ready',
        ready: false,
        db: 'connected',
        catalog: 'uninitialized',
        activeServices: 0,
        totalServices: 0,
        timestamp,
      });
      return;
    }

    if (activeServices === 0) {
      res.status(503).json({
        status: 'not_ready',
        ready: false,
        db: 'connected',
        catalog: 'no_active_services',
        activeServices: 0,
        totalServices,
        timestamp,
      });
      return;
    }

    res.json({
      status: 'ready',
      ready: true,
      db: 'connected',
      catalog: 'initialized',
      activeServices,
      totalServices,
      timestamp,
    });
  } catch {
    res.status(503).json({
      status: 'unavailable',
      ready: false,
      db: 'disconnected',
      catalog: 'unknown',
      timestamp,
    });
  }
}
