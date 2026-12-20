import { beforeEach, describe, expect, it, vi } from 'vitest';

interface StoredProgress {
  id: string;
  userId: string;
  serviceSlug: string;
  answersJson: Record<string, string>;
  checkedDocIds: string[];
  updatedAt: Date;
}

const store = new Map<string, StoredProgress>();

const mocks = vi.hoisted(() => ({
  serviceFindUnique: vi.fn(),
  progressUpdateMany: vi.fn(),
  progressCreate: vi.fn(),
  progressFindUnique: vi.fn(),
  progressFindUniqueOrThrow: vi.fn(),
}));

vi.mock('../src/lib/prisma.js', () => ({
  prisma: {
    service: {
      findUnique: mocks.serviceFindUnique,
    },
    userProgress: {
      updateMany: mocks.progressUpdateMany,
      create: mocks.progressCreate,
      findUnique: mocks.progressFindUnique,
      findUniqueOrThrow: mocks.progressFindUniqueOrThrow,
    },
  },
}));

import { upsertUserProgress } from '../src/services/progress.service.js';

describe('upsertUserProgress — Atomic PostgreSQL Row-Lock Write Ordering', () => {
  beforeEach(() => {
    store.clear();
    vi.clearAllMocks();

    mocks.serviceFindUnique.mockResolvedValue({ slug: 'indian-passport', isActive: true });

    mocks.progressUpdateMany.mockImplementation(
      async (args: {
        where: { userId: string; serviceSlug: string; updatedAt?: { lte: Date } };
        data: {
          answersJson: Record<string, string>;
          checkedDocIds: string[];
          updatedAt: Date;
        };
      }) => {
        const key = `${args.where.userId}:${args.where.serviceSlug}`;
        const existing = store.get(key);
        if (!existing) return { count: 0 };
        if (args.where.updatedAt?.lte && existing.updatedAt.getTime() > args.where.updatedAt.lte.getTime()) {
          return { count: 0 };
        }
        store.set(key, {
          ...existing,
          answersJson: args.data.answersJson,
          checkedDocIds: args.data.checkedDocIds,
          updatedAt: args.data.updatedAt,
        });
        return { count: 1 };
      },
    );

    mocks.progressCreate.mockImplementation(
      async (args: {
        data: {
          userId: string;
          serviceSlug: string;
          answersJson: Record<string, string>;
          checkedDocIds: string[];
          updatedAt: Date;
        };
      }) => {
        const key = `${args.data.userId}:${args.data.serviceSlug}`;
        if (store.has(key)) {
          throw Object.assign(new Error('Unique constraint failed'), { code: 'P2002' });
        }
        const created: StoredProgress = {
          id: 'prog-1',
          userId: args.data.userId,
          serviceSlug: args.data.serviceSlug,
          answersJson: args.data.answersJson,
          checkedDocIds: args.data.checkedDocIds,
          updatedAt: args.data.updatedAt,
        };
        store.set(key, created);
        return created;
      },
    );

    mocks.progressFindUnique.mockImplementation(
      async (args: { where: { userId_serviceSlug: { userId: string; serviceSlug: string } } }) => {
        const key = `${args.where.userId_serviceSlug.userId}:${args.where.userId_serviceSlug.serviceSlug}`;
        return store.get(key) ?? null;
      },
    );

    mocks.progressFindUniqueOrThrow.mockImplementation(
      async (args: { where: { userId_serviceSlug: { userId: string; serviceSlug: string } } }) => {
        const key = `${args.where.userId_serviceSlug.userId}:${args.where.userId_serviceSlug.serviceSlug}`;
        const found = store.get(key);
        if (!found) throw new Error('Record not found');
        return found;
      },
    );
  });

  it('uses atomic conditional updateMany so an older out-of-order save T1 cannot overwrite newer save T2', async () => {
    const t2Iso = '2026-12-18T12:05:00.000Z';
    const t1Iso = '2026-12-18T12:00:00.000Z';
    const t3Iso = '2026-12-18T12:10:00.000Z';

    // First write T2 creates the record
    const afterT2 = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'tatkaal' },
      checkedDocIds: ['doc-a'],
      clientUpdatedAt: t2Iso,
    });
    expect(afterT2.checkedDocIds).toEqual(['doc-a']);
    expect(afterT2.updatedAt.toISOString()).toBe(t2Iso);
    expect(mocks.progressCreate).toHaveBeenCalledTimes(1);

    // Older out-of-order write T1 arrives later -> conditional updateMany returns count: 0, T2 preserved
    const afterStaleT1 = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'normal' },
      checkedDocIds: ['doc-a', 'doc-b'],
      clientUpdatedAt: t1Iso,
    });
    expect(afterStaleT1.checkedDocIds).toEqual(['doc-a']);
    expect(afterStaleT1.answersJson).toEqual({ speed: 'tatkaal' });
    expect(afterStaleT1.updatedAt.toISOString()).toBe(t2Iso);
    expect(mocks.progressCreate).toHaveBeenCalledTimes(1);

    // Newer write T3 arrives -> conditional updateMany succeeds with count: 1
    const afterT3 = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'tatkaal' },
      checkedDocIds: [],
      clientUpdatedAt: t3Iso,
    });
    expect(afterT3.checkedDocIds).toEqual([]);
    expect(afterT3.updatedAt.toISOString()).toBe(t3Iso);
  });

  it('recovers cleanly from a P2002 concurrent-insert race without letting older T1 overwrite T2', async () => {
    const t1Iso = '2026-12-18T12:00:00.000Z';
    const t2Iso = '2026-12-18T12:05:00.000Z';

    // Simulate T1 seeing empty table during updateMany + findUnique, while T2 inserts right before T1 calls create()
    mocks.progressFindUnique.mockImplementationOnce(async () => {
      store.set('user-1:indian-passport', {
        id: 'prog-race',
        userId: 'user-1',
        serviceSlug: 'indian-passport',
        answersJson: { speed: 'tatkaal' },
        checkedDocIds: ['doc-a'],
        updatedAt: new Date(t2Iso),
      });
      return null;
    });

    const resultForStaleT1 = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'normal' },
      checkedDocIds: ['doc-a', 'doc-b'],
      clientUpdatedAt: t1Iso,
    });

    // T1 hits P2002 on create, retries conditional updateMany (lte T1 fails against T2), returns T2 unchanged
    expect(resultForStaleT1.checkedDocIds).toEqual(['doc-a']);
    expect(resultForStaleT1.updatedAt.toISOString()).toBe(t2Iso);
  });

  it('recovers cleanly from a P2002 concurrent-insert race when newer T2 loses the initial create to T1', async () => {
    const t1Iso = '2026-12-18T12:00:00.000Z';
    const t2Iso = '2026-12-18T12:05:00.000Z';

    // Simulate T2 seeing empty table, while older T1 inserts right before T2 calls create()
    mocks.progressFindUnique.mockImplementationOnce(async () => {
      store.set('user-1:indian-passport', {
        id: 'prog-race-2',
        userId: 'user-1',
        serviceSlug: 'indian-passport',
        answersJson: { speed: 'normal' },
        checkedDocIds: ['doc-a', 'doc-b'],
        updatedAt: new Date(t1Iso),
      });
      return null;
    });

    const resultForNewerT2 = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'tatkaal' },
      checkedDocIds: ['doc-a'],
      clientUpdatedAt: t2Iso,
    });

    // T2 hits P2002 on create, retries conditional updateMany (T1 <= T2 succeeds), returns T2
    expect(resultForNewerT2.checkedDocIds).toEqual(['doc-a']);
    expect(resultForNewerT2.answersJson).toEqual({ speed: 'tatkaal' });
    expect(resultForNewerT2.updatedAt.toISOString()).toBe(t2Iso);
  });

  it('retries conditional updateMany when older T1 inserts between T2 updateMany and findUnique', async () => {
    const t1Iso = '2026-12-18T12:00:00.000Z';
    const t2Iso = '2026-12-18T12:05:00.000Z';

    // Step 1: T2 calls updateMany on empty store -> { count: 0 }, then older T1 inserts before T2's findUnique runs
    const defaultUpdateMany = mocks.progressUpdateMany.getMockImplementation()!;
    mocks.progressUpdateMany.mockImplementationOnce(async (args) => {
      const res = await defaultUpdateMany(args);
      expect(res.count).toBe(0);
      store.set('user-1:indian-passport', {
        id: 'prog-interleave-1',
        userId: 'user-1',
        serviceSlug: 'indian-passport',
        answersJson: { speed: 'normal' },
        checkedDocIds: ['doc-a', 'doc-b'],
        updatedAt: new Date(t1Iso),
      });
      return res;
    });

    const result = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'tatkaal' },
      checkedDocIds: ['doc-a'],
      clientUpdatedAt: t2Iso,
    });

    // T2 discovers T1 (<= T2), retries conditional updateMany, atomically overwrites T1, and returns T2
    expect(mocks.progressUpdateMany).toHaveBeenCalledTimes(2);
    expect(mocks.progressCreate).not.toHaveBeenCalled();
    expect(result.checkedDocIds).toEqual(['doc-a']);
    expect(result.answersJson).toEqual({ speed: 'tatkaal' });
    expect(result.updatedAt.toISOString()).toBe(t2Iso);
  });

  it('preserves even newer T3 if T3 lands between T2 findUnique and T2 retry updateMany', async () => {
    const t1Iso = '2026-12-18T12:00:00.000Z';
    const t2Iso = '2026-12-18T12:05:00.000Z';
    const t3Iso = '2026-12-18T12:10:00.000Z';

    const defaultUpdateMany = mocks.progressUpdateMany.getMockImplementation()!;
    const defaultFindUnique = mocks.progressFindUnique.getMockImplementation()!;

    // 1. T2's first updateMany sees empty store ({ count: 0 }), then older T1 lands
    mocks.progressUpdateMany.mockImplementationOnce(async (args) => {
      const res = await defaultUpdateMany(args);
      store.set('user-1:indian-passport', {
        id: 'prog-interleave-2',
        userId: 'user-1',
        serviceSlug: 'indian-passport',
        answersJson: { speed: 'normal' },
        checkedDocIds: ['doc-a', 'doc-b'],
        updatedAt: new Date(t1Iso),
      });
      return res;
    });

    // 2. T2's findUnique returns T1, then even newer T3 overwrites the store before T2's retry updateMany runs
    mocks.progressFindUnique.mockImplementationOnce(async (args) => {
      const foundT1 = await defaultFindUnique(args);
      store.set('user-1:indian-passport', {
        id: 'prog-interleave-2',
        userId: 'user-1',
        serviceSlug: 'indian-passport',
        answersJson: { speed: 'tatkaal' },
        checkedDocIds: [],
        updatedAt: new Date(t3Iso),
      });
      return foundT1;
    });

    const result = await upsertUserProgress('user-1', 'indian-passport', {
      answersJson: { speed: 'tatkaal' },
      checkedDocIds: ['doc-a'],
      clientUpdatedAt: t2Iso,
    });

    // Retry updateMany evaluates T3 <= T2 (false -> 0 rows updated), and findUniqueOrThrow returns T3 intact
    expect(mocks.progressUpdateMany).toHaveBeenCalledTimes(2);
    expect(mocks.progressCreate).not.toHaveBeenCalled();
    expect(result.checkedDocIds).toEqual([]);
    expect(result.updatedAt.toISOString()).toBe(t3Iso);
  });
});
