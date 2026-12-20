import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';

describe('Server AppSec, Anti-DoS & Validation Hardening', () => {
  it('sets strict Helmet headers and disables X-Powered-By', async () => {
    const res = await request(app).get('/api/v1/nonexistent-security-probe');
    expect(res.status).toBe(404);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBe('DENY');
    expect(res.headers['referrer-policy']).toBe('no-referrer');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  it('rejects untrusted cross-origin requests with 403 CORS error', async () => {
    const res = await request(app)
      .get('/api/v1/nonexistent-security-probe')
      .set('Origin', 'https://evil-attacker.example');
    expect(res.status).toBe(403);
    expect(res.body.error).toBe('Origin not allowed by CORS');
  });

  it('enforces 16kb JSON body limit (Anti-DoS) with clean 413 response', async () => {
    const res = await request(app)
      .post('/api/v1/reports')
      .send({
        serviceSlug: 'indian-passport',
        issueType: 'OTHER',
        description: 'x'.repeat(20_000),
      });
    expect(res.status).toBe(413);
    expect(res.body.error).toBe('Request payload too large');
  });

  it('rejects unknown fields via strict Zod schemas on write routes', async () => {
    const reportRes = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'OTHER',
      description: 'Valid description over ten chars',
      unexpectedField: 'injected',
    });
    expect(reportRes.status).toBe(400);

    const loginRes = await request(app).post('/api/v1/auth/login').send({
      email: 'citizen@example.com',
      password: 'Password123!',
      role: 'ADMIN',
    });
    expect(loginRes.status).toBe(400);
  });

  it('blocks unauthenticated access to protected progress and admin endpoints', async () => {
    const adminRes = await request(app).get('/api/v1/admin/reports');
    expect(adminRes.status).toBe(401);

    const progressRes = await request(app).get('/api/v1/progress');
    expect(progressRes.status).toBe(401);
  });
});
