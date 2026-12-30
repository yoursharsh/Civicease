import { describe, expect, it, vi } from 'vitest';
import type { NextFunction, Request, Response } from 'express';
import request from 'supertest';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { app } from '../src/app.js';
import { AppError, errorHandler } from '../src/middleware/errorHandler.js';

function createMockRes() {
  const res = {
    statusCode: 200,
    body: undefined as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

describe('BE-03 — Malformed JSON & Error Classification (Isolated, No DB)', () => {
  it('returns HTTP 400 Invalid JSON body for malformed JSON payloads without leaking raw body or stack', async () => {
    const res = await request(app)
      .post('/api/v1/reports')
      .set('Content-Type', 'application/json')
      .send('{"serviceSlug": "indian-passport", "description": ');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid JSON body' });
    expect(JSON.stringify(res.body)).not.toContain('serviceSlug');
  });

  it('preserves HTTP 413 for oversized payloads (>16kb)', async () => {
    const res = await request(app)
      .post('/api/v1/reports')
      .send({
        serviceSlug: 'indian-passport',
        issueType: 'OTHER',
        description: 'x'.repeat(20_000),
      });

    expect(res.status).toBe(413);
    expect(res.body).toEqual({ error: 'Request payload too large' });
  });

  it('does NOT misclassify generic internal SyntaxError as HTTP 400', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const res = createMockRes();

    errorHandler(
      new SyntaxError('Unexpected token in internal JSON'),
      {} as Request,
      res as unknown as Response,
      (() => undefined) as NextFunction,
    );

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ error: 'Internal server error' });
    consoleSpy.mockRestore();
  });

  it('preserves AppError, ZodError, Prisma P2002/P2025, and generic 500 error classifications', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const next = (() => undefined) as NextFunction;

    // AppError
    const resApp = createMockRes();
    errorHandler(new AppError(403, 'Forbidden'), {} as Request, resApp as unknown as Response, next);
    expect(resApp.statusCode).toBe(403);
    expect(resApp.body).toEqual({ error: 'Forbidden' });

    // ZodError
    const resZod = createMockRes();
    const parsed = z.object({ name: z.string().min(3) }).safeParse({ name: 'a' });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      errorHandler(parsed.error, {} as Request, resZod as unknown as Response, next);
    }
    expect(resZod.statusCode).toBe(400);
    expect((resZod.body as { error: string }).error).toBe('Validation failed');

    // Prisma P2002
    const resDup = createMockRes();
    errorHandler(
      new Prisma.PrismaClientKnownRequestError('Unique constraint', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
      {} as Request,
      resDup as unknown as Response,
      next,
    );
    expect(resDup.statusCode).toBe(409);

    // Prisma P2025
    const resNotFound = createMockRes();
    errorHandler(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
      {} as Request,
      resNotFound as unknown as Response,
      next,
    );
    expect(resNotFound.statusCode).toBe(404);

    // Unexpected Error -> 500
    const res500 = createMockRes();
    errorHandler(new Error('Database exploded'), {} as Request, res500 as unknown as Response, next);
    expect(res500.statusCode).toBe(500);
    expect(res500.body).toEqual({ error: 'Internal server error' });

    consoleSpy.mockRestore();
  });
});

describe('BE-02 — Server Report Validation Consistency (Isolated, No DB)', () => {
  it('rejects whitespace-only and <10 trimmed-character descriptions with HTTP 400', async () => {
    const wsOnly = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'FEE_CHANGED',
      description: '               ',
    });
    expect(wsOnly.status).toBe(400);

    const nineMeaningful = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'FEE_CHANGED',
      description: '   123456789   ',
    });
    expect(nineMeaningful.status).toBe(400);
  });

  it('rejects descriptions exceeding 1000 trimmed characters and invalid optional emails with HTTP 400', async () => {
    const tooLong = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'OTHER',
      description: 'a'.repeat(1001),
    });
    expect(tooLong.status).toBe(400);

    const badEmail = await request(app).post('/api/v1/reports').send({
      serviceSlug: 'indian-passport',
      issueType: 'OTHER',
      description: 'Valid description over ten chars',
      reporterEmail: 'not-an-email',
    });
    expect(badEmail.status).toBe(400);
  });
});
