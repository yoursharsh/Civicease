import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { prisma } from '../src/lib/prisma.js';
import { SEED_SERVICES } from '../prisma/seedData.js';

const testCitizenEmail = `citizen-test-${Date.now()}@civicease.test`;
const testPassword = 'TestPassword123!';
const createdReportIds: string[] = [];

beforeAll(async () => {
  await prisma.$connect();
});

afterAll(async () => {
  if (createdReportIds.length > 0) {
    await prisma.outdatedReport.deleteMany({ where: { id: { in: createdReportIds } } });
  }
  await prisma.user.deleteMany({ where: { email: testCitizenEmail } });
  await prisma.$disconnect();
});

describe('CivicEase REST API (/api/v1)', () => {
  it('GET /api/v1/health reports connected database', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.db).toBe('connected');
  });

  it('GET /api/v1/services lists all 50 seeded bilingual services with lightweight payloads, gzip, Cache-Control, and smart fuzzy search', async () => {
    expect(SEED_SERVICES).toHaveLength(50);

    const allRes = await request(app)
      .get('/api/v1/services')
      .set('Accept-Encoding', 'gzip');
    expect(allRes.status).toBe(200);
    expect(allRes.headers['cache-control']).toContain('max-age=300');
    expect(allRes.headers['content-encoding']).toBe('gzip');
    expect(allRes.body.services).toHaveLength(SEED_SERVICES.length);

    const first = allRes.body.services[0];
    expect(first.decisionTreeJson).toBeUndefined();
    expect(first.documentsJson).toBeUndefined();
    expect(first.stepsJson).toBeUndefined();
    expect(first.rejectionTrapsJson).toBeUndefined();
    expect(Object.keys(first.feesJson[0])).toEqual(['amountInr']);

    const expectedCertCount = SEED_SERVICES.filter((s) => s.category === 'CERTIFICATES').length;
    const certRes = await request(app).get('/api/v1/services?category=CERTIFICATES');
    expect(certRes.status).toBe(200);
    expect(certRes.body.services).toHaveLength(expectedCertCount);

    const welfareRes = await request(app).get('/api/v1/services?category=WELFARE');
    expect(welfareRes.status).toBe(200);
    expect(welfareRes.body.services.some((s: { slug: string }) => s.slug === 'telangana-ration-card')).toBe(true);

    const healthRes = await request(app).get('/api/v1/services?category=HEALTHCARE');
    expect(healthRes.status).toBe(200);
    expect(healthRes.body.services.some((s: { slug: string }) => s.slug === 'abha-aarogyasri-health-card')).toBe(true);

    const searchAssertions: Array<[string, string]> = [
      ['Driving License', 'telangana-driving-licence'],
      ['driving licsense', 'telangana-driving-licence'],
      ['DL', 'telangana-driving-licence'],
      ['PAN', 'pan-card'],
      ['ration card', 'telangana-ration-card'],
      ['voter', 'voter-id-card'],
      ['aadhar', 'aadhaar-card-update'],
      ['digilocker', 'digilocker-setup'],
      ['పాస్‌పోర్ట్', 'indian-passport'],
      ['రేషన్ కార్డు', 'telangana-ration-card'],
    ];

    for (const [query, expectedSlug] of searchAssertions) {
      const res = await request(app).get(`/api/v1/services?search=${encodeURIComponent(query)}`);
      expect(res.status).toBe(200);
      expect(res.body.services.length, `Expected results for "${query}"`).toBeGreaterThan(0);
      expect(res.body.services[0].slug, `Top hit for "${query}"`).toBe(expectedSlug);
    }

    const badCatRes = await request(app).get('/api/v1/services?category=INVALID');
    expect(badCatRes.status).toBe(400);

    for (const svc of allRes.body.services) {
      expect(svc.titleEn.length).toBeGreaterThan(3);
      expect(svc.titleTe.length).toBeGreaterThan(3);
      expect(svc.officialPortalUrl).toMatch(/^https:\/\//);
    }
  });

  it('GET /api/v1/services/:slug returns full bilingual blueprint or 404', async () => {
    const res = await request(app).get('/api/v1/services/indian-passport');
    expect(res.status).toBe(200);
    expect(res.body.service.slug).toBe('indian-passport');
    expect(Array.isArray(res.body.service.decisionTreeJson)).toBe(true);
    expect(Array.isArray(res.body.service.documentsJson)).toBe(true);
    expect(Array.isArray(res.body.service.feesJson)).toBe(true);
    expect(Array.isArray(res.body.service.stepsJson)).toBe(true);
    expect(Array.isArray(res.body.service.rejectionTrapsJson)).toBe(true);

    const digilockerRes = await request(app).get('/api/v1/services/digilocker-setup');
    expect(digilockerRes.status).toBe(200);
    expect(digilockerRes.body.service.slug).toBe('digilocker-setup');

    const missing = await request(app).get('/api/v1/services/non-existent-service');
    expect(missing.status).toBe(404);
  });

  it('POST /api/v1/reports validates input with Zod and saves valid citizen report', async () => {
    const bad = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'FEE_CHANGED',
      description: 'short',
    });
    expect(bad.status).toBe(400);

    const good = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'telangana-income-certificate',
      issueType: 'FEE_CHANGED',
      description: 'MeeSeva counter charged an extra ₹2.50 per additional scanned page.',
      reporterEmail: 'citizen@example.com',
    });
    expect(good.status).toBe(201);
    expect(good.body.report.status).toBe('OPEN');
    createdReportIds.push(good.body.report.id);
  });

  it('POST /api/v1/reports accepts a valid correction submission for newly reconciled service digilocker-setup', async () => {
    const res = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'digilocker-setup',
      issueType: 'OTHER',
      description: 'Synthetic test correction report verifying DigiLocker guide accepts submissions in connected mode.',
    });
    expect(res.status).toBe(201);
    expect(typeof res.body.report.id).toBe('string');
    expect(res.body.report.id.length).toBeGreaterThan(0);
    expect(res.body.report.serviceSlug).toBe('digilocker-setup');
    expect(res.body.report.issueType).toBe('OTHER');
    expect(res.body.report.status).toBe('OPEN');
    createdReportIds.push(res.body.report.id);
  });

  it('Auth + Progress Sync flow works with HTTP-only cookies and blocks citizen from admin routes', async () => {
    const agent = request.agent(app);

    const regRes = await agent.post('/api/v1/auth/register').send({
      email: testCitizenEmail,
      password: testPassword,
      name: 'Test Citizen',
      preferredLang: 'te',
    });
    expect(regRes.status).toBe(201);
    expect(regRes.body.user.role).toBe('CITIZEN');
    expect(regRes.headers['set-cookie']?.[0]).toContain('civicease_token=');
    expect(regRes.headers['set-cookie']?.[0]).toContain('HttpOnly');

    const meRes = await agent.get('/api/v1/auth/me');
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.email).toBe(testCitizenEmail);

    const saveRes = await agent.put('/api/v1/progress/indian-passport').send({
      answersJson: { applicationType: 'fresh', ageGroup: 'adult', speed: 'normal', education: 'ecnr' },
      checkedDocIds: ['pp-address-proof', 'pp-dob-proof', 'pp-address-proof'],
    });
    expect(saveRes.status).toBe(200);
    expect(saveRes.body.progress.checkedDocIds).toEqual(['pp-address-proof', 'pp-dob-proof']);

    const listRes = await agent.get('/api/v1/progress');
    expect(listRes.status).toBe(200);
    expect(listRes.body.progress).toHaveLength(1);

    const forbidden = await agent.get('/api/v1/admin/reports');
    expect(forbidden.status).toBe(403);

    const logoutRes = await agent.post('/api/v1/auth/logout');
    expect(logoutRes.status).toBe(200);
  });

  it('Admin login can review reports and update service verification metadata', async () => {
    const adminAgent = request.agent(app);

    const loginRes = await adminAgent.post('/api/v1/auth/login').send({
      email: process.env.ADMIN_EMAIL || 'admin@civicease.in',
      password: process.env.ADMIN_PASSWORD || 'ChangeMeAdmin123!',
    });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body.user.role).toBe('ADMIN');

    const primaryReportId = createdReportIds[0];
    const reportsRes = await adminAgent.get('/api/v1/admin/reports');
    expect(reportsRes.status).toBe(200);
    expect(reportsRes.body.reports.some((r: { id: string }) => r.id === primaryReportId)).toBe(true);

    if (primaryReportId) {
      const resolveRes = await adminAgent
        .patch(`/api/v1/admin/reports/${primaryReportId}`)
        .send({ status: 'RESOLVED' });
      expect(resolveRes.status).toBe(200);
      expect(resolveRes.body.report.status).toBe('RESOLVED');
    }

    const patchSvcRes = await adminAgent
      .patch('/api/v1/admin/services/telangana-epass-scholarship')
      .send({ lastVerifiedAt: new Date().toISOString() });
    expect(patchSvcRes.status).toBe(200);
    expect(patchSvcRes.body.service.slug).toBe('telangana-epass-scholarship');
  });

  it('Enforces security headers, strict CORS, 16kb body limit, strict Zod schemas, and safe auth errors', async () => {
    const healthRes = await request(app).get('/api/v1/health');
    expect(healthRes.headers['x-content-type-options']).toBe('nosniff');
    expect(healthRes.headers['x-frame-options']).toBe('DENY');
    expect(healthRes.headers['referrer-policy']).toBe('no-referrer');
    expect(healthRes.headers['x-powered-by']).toBeUndefined();

    const badOriginRes = await request(app)
      .get('/api/v1/health')
      .set('Origin', 'https://evil-attacker.example');
    expect(badOriginRes.status).toBe(403);

    const oversizedRes = await request(app)
      .post('/api/v1/reports')
      .send({
        serviceSlug: 'indian-passport',
        issueType: 'OTHER',
        description: 'x'.repeat(20_000),
      });
    expect(oversizedRes.status).toBe(413);

    const unknownFieldRes = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'OTHER',
      description: 'Valid description over ten chars',
      unexpectedAdminField: true,
    });
    expect(unknownFieldRes.status).toBe(400);

    const badLoginRes = await request(app).post('/api/v1/auth/login').send({
      email: 'nonexistent-user@civicease.test',
      password: 'WrongPassword123!',
    });
    expect(badLoginRes.status).toBe(401);
    expect(badLoginRes.body.error).toBe('Invalid credentials');
    expect(badLoginRes.body.passwordHash).toBeUndefined();
  });
});
