import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Prisma, ReportStatus } from '@prisma/client';
import request from 'supertest';

interface MockReportRow {
  id: string;
  serviceSlug: string;
  issueType: 'FEE_CHANGED' | 'DOC_CHANGED' | 'BROKEN_LINK' | 'OTHER';
  description: string;
  reporterEmail: string | null;
  status: ReportStatus;
  createdAt: Date;
  service: { slug: string; titleEn: string; titleTe: string };
}

let mockStore: MockReportRow[] = [];

function evaluateWhere(row: MockReportRow, where?: Prisma.OutdatedReportWhereInput): boolean {
  if (!where) return true;
  if (where.status && row.status !== where.status) return false;
  if (where.AND) {
    const list = Array.isArray(where.AND) ? where.AND : [where.AND];
    if (!list.every((clause) => evaluateWhere(row, clause))) return false;
  }
  if (where.OR) {
    if (!where.OR.some((clause) => evaluateWhere(row, clause))) return false;
  }
  if (where.createdAt !== undefined) {
    if (where.createdAt instanceof Date) {
      if (row.createdAt.getTime() !== where.createdAt.getTime()) return false;
    } else if (typeof where.createdAt === 'object' && where.createdAt !== null && 'lt' in where.createdAt) {
      const lt = where.createdAt.lt as Date;
      if (!(row.createdAt.getTime() < lt.getTime())) return false;
    }
  }
  if (where.id !== undefined) {
    if (typeof where.id === 'object' && where.id !== null && 'lt' in where.id) {
      const ltId = String(where.id.lt);
      if (!(row.id < ltId)) return false;
    }
  }
  return true;
}

vi.mock('../src/lib/prisma.js', () => ({
  prisma: {
    outdatedReport: {
      findMany: vi.fn(
        async (args?: {
          where?: Prisma.OutdatedReportWhereInput;
          take?: number;
        }) => {
          const filtered = mockStore
            .filter((row) => evaluateWhere(row, args?.where))
            .sort((a, b) => {
              const diff = b.createdAt.getTime() - a.createdAt.getTime();
              if (diff !== 0) return diff;
              return b.id.localeCompare(a.id);
            });
          return typeof args?.take === 'number' ? filtered.slice(0, args.take) : filtered;
        },
      ),
    },
  },
}));

import {
  DEFAULT_REPORTS_PAGE_LIMIT,
  decodeReportCursor,
  listOutdatedReports,
} from '../src/services/report.service.js';
import { reportQuerySchema } from '../src/routes/admin.routes.js';
import { app } from '../src/app.js';

function makeReport(id: string, isoDate: string, status: ReportStatus = 'OPEN'): MockReportRow {
  return {
    id,
    serviceSlug: 'indian-passport',
    issueType: 'FEE_CHANGED',
    description: `Synthetic report ${id}`,
    reporterEmail: null,
    status,
    createdAt: new Date(isoDate),
    service: {
      slug: 'indian-passport',
      titleEn: 'Indian Passport',
      titleTe: 'భారతీయ పాస్‌పోర్ట్',
    },
  };
}

describe('BE-04 — Administrative Report Cursor Pagination', () => {
  beforeEach(() => {
    mockStore = [];
  });

  it('handles empty result sets, fewer than one page, and exactly one page accurately', async () => {
    const empty = await listOutdatedReports();
    expect(empty.reports).toEqual([]);
    expect(empty.pagination).toEqual({
      limit: DEFAULT_REPORTS_PAGE_LIMIT,
      hasMore: false,
      nextCursor: null,
    });

    mockStore = [
      makeReport('rep-01', '2026-12-20T10:00:00.000Z'),
      makeReport('rep-02', '2026-12-21T10:00:00.000Z'),
      makeReport('rep-03', '2026-12-22T10:00:00.000Z'),
    ];
    const partial = await listOutdatedReports({ limit: 5 });
    expect(partial.reports.map((r) => r.id)).toEqual(['rep-03', 'rep-02', 'rep-01']);
    expect(partial.pagination).toEqual({ limit: 5, hasMore: false, nextCursor: null });

    const exact = await listOutdatedReports({ limit: 3 });
    expect(exact.reports).toHaveLength(3);
    expect(exact.pagination).toEqual({ limit: 3, hasMore: false, nextCursor: null });
  });

  it('paginates cleanly across >2 pages with identical createdAt ties (zero duplicates, zero skips)', async () => {
    const sameTs = '2026-12-25T12:00:00.000Z';
    mockStore = [
      makeReport('rep-a', '2026-12-24T12:00:00.000Z'),
      makeReport('rep-b', sameTs),
      makeReport('rep-c', sameTs),
      makeReport('rep-d', sameTs),
      makeReport('rep-e', sameTs),
      makeReport('rep-f', '2026-12-26T12:00:00.000Z'),
      makeReport('rep-g', '2026-12-27T12:00:00.000Z'),
    ];

    const page1 = await listOutdatedReports({ limit: 3 });
    expect(page1.reports.map((r) => r.id)).toEqual(['rep-g', 'rep-f', 'rep-e']);
    expect(page1.pagination.hasMore).toBe(true);
    expect(page1.pagination.nextCursor).toBeTruthy();

    const page2 = await listOutdatedReports({
      limit: 3,
      cursor: page1.pagination.nextCursor ?? undefined,
    });
    expect(page2.reports.map((r) => r.id)).toEqual(['rep-d', 'rep-c', 'rep-b']);
    expect(page2.pagination.hasMore).toBe(true);
    expect(page2.pagination.nextCursor).toBeTruthy();

    const page3 = await listOutdatedReports({
      limit: 3,
      cursor: page2.pagination.nextCursor ?? undefined,
    });
    expect(page3.reports.map((r) => r.id)).toEqual(['rep-a']);
    expect(page3.pagination).toEqual({ limit: 3, hasMore: false, nextCursor: null });

    const allCollected = [
      ...page1.reports.map((r) => r.id),
      ...page2.reports.map((r) => r.id),
      ...page3.reports.map((r) => r.id),
    ];
    expect(allCollected).toHaveLength(7);
    expect(new Set(allCollected).size).toBe(7);
  });

  it('filters by status cleanly while paginating', async () => {
    mockStore = [
      makeReport('r1', '2026-12-21T00:00:00.000Z', 'OPEN'),
      makeReport('r2', '2026-12-22T00:00:00.000Z', 'RESOLVED'),
      makeReport('r3', '2026-12-23T00:00:00.000Z', 'OPEN'),
      makeReport('r4', '2026-12-24T00:00:00.000Z', 'REVIEWED'),
      makeReport('r5', '2026-12-25T00:00:00.000Z', 'OPEN'),
    ];

    const p1 = await listOutdatedReports({ status: 'OPEN', limit: 2 });
    expect(p1.reports.map((r) => r.id)).toEqual(['r5', 'r3']);
    expect(p1.pagination.hasMore).toBe(true);

    const p2 = await listOutdatedReports({
      status: 'OPEN',
      limit: 2,
      cursor: p1.pagination.nextCursor ?? undefined,
    });
    expect(p2.reports.map((r) => r.id)).toEqual(['r1']);
    expect(p2.pagination.hasMore).toBe(false);
  });

  it('rejects invalid pagination query parameters, malformed cursors, and unauthenticated requests', async () => {
    expect(reportQuerySchema.safeParse({ limit: '25', status: 'OPEN' }).success).toBe(true);
    expect(reportQuerySchema.safeParse({ limit: '0' }).success).toBe(false);
    expect(reportQuerySchema.safeParse({ limit: '101' }).success).toBe(false);
    expect(reportQuerySchema.safeParse({ limit: 'abc' }).success).toBe(false);
    expect(reportQuerySchema.safeParse({ limit: '10.5' }).success).toBe(false);
    expect(reportQuerySchema.safeParse({ unknownParam: '1' }).success).toBe(false);

    expect(() => decodeReportCursor('not-valid-base64-json!!!')).toThrow(/Invalid pagination cursor/i);
    expect(() =>
      decodeReportCursor(Buffer.from(JSON.stringify({ createdAt: 'bad-date', id: 'x' })).toString('base64url')),
    ).toThrow(/Invalid pagination cursor/i);

    const unauthRes = await request(app).get('/api/v1/admin/reports?limit=10');
    expect(unauthRes.status).toBe(401);
  });
});
