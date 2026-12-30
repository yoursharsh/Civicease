import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { SEED_SERVICES } from '../prisma/seedData.js';
import { signAuthToken } from '../src/middleware/auth.js';

const mockCreateService = vi.fn(async (data: Record<string, unknown>) => ({
  id: 'svc-created-1',
  ...data,
}));
const mockUpdateServiceBySlug = vi.fn(async (slug: string, data: Record<string, unknown>) => ({
  id: 'svc-updated-1',
  slug,
  ...data,
}));

vi.mock('../src/services/serviceCatalog.service.js', () => ({
  listActiveServices: vi.fn(),
  getServiceBySlug: vi.fn(),
  listAllServicesAdmin: vi.fn(async () => []),
  createService: (data: Record<string, unknown>) => mockCreateService(data),
  updateServiceBySlug: (slug: string, data: Record<string, unknown>) =>
    mockUpdateServiceBySlug(slug, data),
}));

import { app } from '../src/app.js';

function toCanonicalApiPayload(svc: (typeof SEED_SERVICES)[number]) {
  return {
    slug: svc.slug,
    category: svc.category,
    titleEn: svc.titleEn,
    titleTe: svc.titleTe,
    summaryEn: svc.summaryEn,
    summaryTe: svc.summaryTe,
    officialPortalUrl: svc.officialPortalUrl,
    estimatedTimeEn: svc.estimatedTimeEn,
    estimatedTimeTe: svc.estimatedTimeTe,
    feesJson: svc.feesJson,
    decisionTreeJson: svc.decisionTreeJson,
    stepsJson: svc.stepsJson,
    documentsJson: svc.documentsJson,
    rejectionTrapsJson: svc.rejectionTrapsJson,
    searchAliases: svc.searchAliases,
    lastVerifiedAt: svc.lastVerifiedAt.toISOString(),
    isActive: true,
  };
}

const ADMIN_LIMIT_BYTES = 32 * 1024;
const PUBLIC_LIMIT_BYTES = 16 * 1024;

describe('B-FIX-02 — Narrowly Scoped 32 KB Admin Service Payload Limit & 16 KB Public Preservation', () => {
  const adminToken = signAuthToken({
    userId: 'admin-test-id',
    email: 'admin@civicease.in',
    role: 'ADMIN',
  });
  const citizenToken = signAuthToken({
    userId: 'citizen-test-id',
    email: 'citizen@example.com',
    role: 'CITIZEN',
  });

  it('confirms all 50 canonical service payloads fit under the 32 KB admin limit (while 8 exceed 16 KB)', () => {
    expect(SEED_SERVICES).toHaveLength(50);

    let maxBytes = 0;
    let over16Kb = 0;
    for (const svc of SEED_SERVICES) {
      const size = Buffer.byteLength(JSON.stringify(toCanonicalApiPayload(svc)), 'utf8');
      if (size > maxBytes) maxBytes = size;
      if (size > PUBLIC_LIMIT_BYTES) over16Kb += 1;
      expect(size, `Canonical guide ${svc.slug} exceeds 32 KB (${size} bytes)`).toBeLessThanOrEqual(
        ADMIN_LIMIT_BYTES,
      );
    }

    expect(over16Kb).toBe(8);
    expect(maxBytes).toBeGreaterThan(22_000);
    expect(maxBytes).toBeLessThanOrEqual(ADMIN_LIMIT_BYTES);
  });

  it('accepts the largest canonical blueprint (indian-passport, ~22.2 KB) on authenticated ADMIN POST and PATCH', async () => {
    const passport = SEED_SERVICES.find((s) => s.slug === 'indian-passport');
    expect(passport).toBeDefined();
    const fullPayload = toCanonicalApiPayload(passport!);
    const payloadBytes = Buffer.byteLength(JSON.stringify(fullPayload), 'utf8');
    expect(payloadBytes).toBeGreaterThan(PUBLIC_LIMIT_BYTES);
    expect(payloadBytes).toBeLessThanOrEqual(ADMIN_LIMIT_BYTES);

    const createRes = await request(app)
      .post('/api/v1/admin/services')
      .set('Cookie', [`civicease_token=${adminToken}`])
      .send(fullPayload);
    expect(createRes.status).toBe(201);
    expect(createRes.body.service.slug).toBe('indian-passport');

    const { slug: _omitSlug, ...patchPayload } = fullPayload;
    const patchRes = await request(app)
      .patch('/api/v1/admin/services/indian-passport')
      .set('Cookie', [`civicease_token=${adminToken}`])
      .send(patchPayload);
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.service.slug).toBe('indian-passport');
  });

  it('rejects unauthenticated (401) and non-admin CITIZEN (403) requests before accepting 22 KB admin service payloads', async () => {
    const passport = SEED_SERVICES.find((s) => s.slug === 'indian-passport')!;
    const fullPayload = toCanonicalApiPayload(passport);

    const unauthRes = await request(app).post('/api/v1/admin/services').send(fullPayload);
    expect(unauthRes.status).toBe(401);

    const citizenRes = await request(app)
      .post('/api/v1/admin/services')
      .set('Cookie', [`civicease_token=${citizenToken}`])
      .send(fullPayload);
    expect(citizenRes.status).toBe(403);
  });

  it('still rejects oversized (>32 KB) admin service payloads with 413 and malformed JSON with 400', async () => {
    const oversizedAdminRes = await request(app)
      .post('/api/v1/admin/services')
      .set('Cookie', [`civicease_token=${adminToken}`])
      .send({ slug: 'too-big', pad: 'x'.repeat(35_000) });
    expect(oversizedAdminRes.status).toBe(413);
    expect(oversizedAdminRes.body).toEqual({ error: 'Request payload too large' });

    const malformedAdminRes = await request(app)
      .post('/api/v1/admin/services')
      .set('Cookie', [`civicease_token=${adminToken}`])
      .set('Content-Type', 'application/json')
      .send('{"slug": "indian-passport", ');
    expect(malformedAdminRes.status).toBe(400);
    expect(malformedAdminRes.body).toEqual({ error: 'Invalid JSON body' });
  });

  it('strictly preserves the 16 KB limit on public endpoints and non-service admin endpoints', async () => {
    const publicOversized = await request(app)
      .post('/api/v1/reports')
      .send({
        serviceSlug: 'indian-passport',
        issueType: 'OTHER',
        description: 'x'.repeat(20_000),
      });
    expect(publicOversized.status).toBe(413);

    const adminReportOversized = await request(app)
      .patch('/api/v1/admin/reports/rep-1')
      .set('Cookie', [`civicease_token=${adminToken}`])
      .send({
        status: 'RESOLVED',
        pad: 'x'.repeat(20_000),
      });
    expect(adminReportOversized.status).toBe(413);
  });
});
