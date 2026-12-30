import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

const mockQueryRaw = vi.fn();
const mockServiceCount = vi.fn();

vi.mock('../src/lib/prisma.js', () => ({
  prisma: {
    $queryRaw: (...args: unknown[]) => mockQueryRaw(...args),
    service: {
      count: (...args: unknown[]) => mockServiceCount(...args),
    },
  },
}));

import { app } from '../src/app.js';

describe('DEP-01 — Health Connectivity & Catalog Readiness Endpoints (Isolated, No DB)', () => {
  beforeEach(() => {
    mockQueryRaw.mockReset();
    mockServiceCount.mockReset();
  });

  it('GET /api/v1/health returns 200 when connected and 503 when database is unavailable', async () => {
    mockQueryRaw.mockResolvedValueOnce([{ '?column?': 1 }]);
    const okRes = await request(app).get('/api/v1/health');
    expect(okRes.status).toBe(200);
    expect(okRes.body.status).toBe('ok');
    expect(okRes.body.db).toBe('connected');

    mockQueryRaw.mockRejectedValueOnce(new Error('ECONNREFUSED'));
    const failRes = await request(app).get('/api/v1/health');
    expect(failRes.status).toBe(503);
    expect(failRes.body.status).toBe('degraded');
    expect(failRes.body.db).toBe('disconnected');
    expect(JSON.stringify(failRes.body)).not.toContain('ECONNREFUSED');
  });

  it('GET /api/v1/health/ready returns 503 when database is unavailable without leaking internals', async () => {
    mockServiceCount.mockRejectedValueOnce(new Error('password authentication failed'));
    const res = await request(app).get('/api/v1/health/ready');
    expect(res.status).toBe(503);
    expect(res.body).toMatchObject({
      status: 'unavailable',
      ready: false,
      db: 'disconnected',
      catalog: 'unknown',
    });
    expect(JSON.stringify(res.body)).not.toContain('password');
  });

  it('GET /api/v1/health/ready returns 503 not_ready when database is connected but catalog is empty', async () => {
    mockServiceCount.mockResolvedValueOnce(0).mockResolvedValueOnce(0);
    const res = await request(app).get('/api/v1/health/ready');
    expect(res.status).toBe(503);
    expect(res.body).toMatchObject({
      status: 'not_ready',
      ready: false,
      db: 'connected',
      catalog: 'uninitialized',
      activeServices: 0,
      totalServices: 0,
    });
  });

  it('GET /api/v1/health/ready returns 200 ready for fully initialized and partially inactive catalogs', async () => {
    // Fully initialized (50 active of 50 total)
    mockServiceCount.mockResolvedValueOnce(50).mockResolvedValueOnce(50);
    const fullRes = await request(app).get('/api/v1/health/ready');
    expect(fullRes.status).toBe(200);
    expect(fullRes.body).toMatchObject({
      status: 'ready',
      ready: true,
      db: 'connected',
      catalog: 'initialized',
      activeServices: 50,
      totalServices: 50,
    });

    // Partially inactive (admin intentionally disabled 3 guides -> still ready!)
    mockServiceCount.mockResolvedValueOnce(50).mockResolvedValueOnce(47);
    const partialRes = await request(app).get('/api/v1/health/ready');
    expect(partialRes.status).toBe(200);
    expect(partialRes.body).toMatchObject({
      status: 'ready',
      ready: true,
      db: 'connected',
      catalog: 'initialized',
      activeServices: 47,
      totalServices: 50,
    });
  });

  it('GET /api/v1/health/ready returns 503 when all catalog records are inactive', async () => {
    mockServiceCount.mockResolvedValueOnce(50).mockResolvedValueOnce(0);
    const res = await request(app).get('/api/v1/health/ready');
    expect(res.status).toBe(503);
    expect(res.body).toMatchObject({
      status: 'not_ready',
      ready: false,
      db: 'connected',
      catalog: 'no_active_services',
      activeServices: 0,
      totalServices: 50,
    });
  });
});
