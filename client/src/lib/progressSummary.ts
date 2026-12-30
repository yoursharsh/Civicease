import type { ServiceDocument } from '../types/service';

export const PROGRESS_STORAGE_KEY = 'civicease-progress-v1';
const RESUME_DISMISSED_STORAGE_KEY = 'civicease-resume-dismissed-v1';

export type ProgressPersistenceStatus = 'idle' | 'saved' | 'memory-only' | 'unavailable';

export interface LocalProgressEntry {
  answersJson: Record<string, string>;
  checkedDocIds: string[];
  updatedAt: string;
}

export type LocalProgressMap = Record<string, LocalProgressEntry>;

export interface ResumeCandidate {
  slug: string;
  entry: LocalProgressEntry;
  timestampMs: number;
}

export interface ChecklistReadiness {
  requiredTotal: number;
  requiredDone: number;
  requiredRemaining: number;
  optionalTotal: number;
  optionalDone: number;
  optionalRemaining: number;
  totalApplicable: number;
  totalDone: number;
  totalRemaining: number;
  hasRequiredDocs: boolean;
  isRequiredReady: boolean;
  isAllChecked: boolean;
  progressPct: number;
  nextRequiredUnchecked: ServiceDocument | null;
  nextOptionalUnchecked: ServiceDocument | null;
  nextUnchecked: ServiceDocument | null;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeAnswers(value: unknown): Record<string, string> | null {
  if (!isPlainRecord(value)) return null;
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === 'string') {
      clean[k] = v;
    }
  }
  return clean;
}

function sanitizeCheckedDocIds(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const seen = new Set<string>();
  const clean: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && item.trim().length > 0 && !seen.has(item)) {
      seen.add(item);
      clean.push(item);
    }
  }
  return clean;
}

function sanitizeEntry(value: unknown): LocalProgressEntry | null {
  if (!isPlainRecord(value)) return null;
  const answersJson = sanitizeAnswers(value.answersJson);
  const checkedDocIds = sanitizeCheckedDocIds(value.checkedDocIds);
  if (!answersJson || !checkedDocIds) return null;
  const rawUpdatedAt = typeof value.updatedAt === 'string' ? value.updatedAt : '';
  const updatedAt =
    rawUpdatedAt && !Number.isNaN(new Date(rawUpdatedAt).getTime())
      ? rawUpdatedAt
      : new Date(0).toISOString();
  return { answersJson, checkedDocIds, updatedAt };
}

export function readLocalProgressMap(): { map: LocalProgressMap; available: boolean } {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { map: {}, available: true };
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return { map: {}, available: true };

    const sanitized: LocalProgressMap = {};
    for (const [slugKey, rawEntry] of Object.entries(parsed)) {
      const valid = sanitizeEntry(rawEntry);
      if (valid) {
        sanitized[slugKey] = valid;
      }
    }
    return { map: sanitized, available: true };
  } catch (err) {
    if (err instanceof SyntaxError) {
      return { map: {}, available: true };
    }
    return { map: {}, available: false };
  }
}

export function writeLocalProgressEntry(
  slug: string,
  entry: LocalProgressEntry,
): 'saved' | 'memory-only' | 'unavailable' {
  try {
    const { map, available } = readLocalProgressMap();
    if (!available) return 'unavailable';
    map[slug] = entry;
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
    return 'saved';
  } catch (err) {
    if (err instanceof DOMException && err.name === 'SecurityError') {
      return 'unavailable';
    }
    return 'memory-only';
  }
}

export function isMeaningfulProgressEntry(entry: LocalProgressEntry): boolean {
  const ts = new Date(entry.updatedAt).getTime();
  if (!Number.isFinite(ts) || ts <= 0) return false;
  return entry.checkedDocIds.length > 0 || Object.keys(entry.answersJson).length > 0;
}

export function findMostRecentProgressEntry(
  validSlugs: ReadonlyMap<string, unknown> | ReadonlySet<string>,
): ResumeCandidate | null {
  const { map, available } = readLocalProgressMap();
  if (!available) return null;

  let best: ResumeCandidate | null = null;
  for (const [slug, entry] of Object.entries(map)) {
    if (!validSlugs.has(slug)) continue;
    if (!isMeaningfulProgressEntry(entry)) continue;
    const timestampMs = new Date(entry.updatedAt).getTime();
    if (!best || timestampMs > best.timestampMs) {
      best = { slug, entry, timestampMs };
    }
  }
  return best;
}

interface DismissedResumeRecord {
  slug: string;
  updatedAt: string;
}

export function isResumeCandidateDismissed(candidate: ResumeCandidate | null): boolean {
  if (!candidate) return false;
  try {
    const raw = window.localStorage.getItem(RESUME_DISMISSED_STORAGE_KEY);
    if (!raw) return false;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return false;
    return parsed.slug === candidate.slug && parsed.updatedAt === candidate.entry.updatedAt;
  } catch {
    return false;
  }
}

export function dismissResumeCandidate(candidate: ResumeCandidate): void {
  const record: DismissedResumeRecord = {
    slug: candidate.slug,
    updatedAt: candidate.entry.updatedAt,
  };
  try {
    window.localStorage.setItem(RESUME_DISMISSED_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage restriction; local component state still hides the card for this session
  }
}

export function computeChecklistReadiness(
  documents: readonly ServiceDocument[],
  checkedDocIds: readonly string[],
): ChecklistReadiness {
  const checkedSet = new Set(checkedDocIds);
  const requiredDocs = documents.filter((doc) => doc.required);
  const optionalDocs = documents.filter((doc) => !doc.required);

  const requiredDone = requiredDocs.filter((doc) => checkedSet.has(doc.id)).length;
  const requiredTotal = requiredDocs.length;
  const requiredRemaining = requiredTotal - requiredDone;

  const optionalDone = optionalDocs.filter((doc) => checkedSet.has(doc.id)).length;
  const optionalTotal = optionalDocs.length;
  const optionalRemaining = optionalTotal - optionalDone;

  const totalApplicable = documents.length;
  const totalDone = requiredDone + optionalDone;
  const totalRemaining = totalApplicable - totalDone;

  const hasRequiredDocs = requiredTotal > 0;
  const isRequiredReady = hasRequiredDocs && requiredDone === requiredTotal;
  const isAllChecked = totalApplicable > 0 && totalDone === totalApplicable;

  const progressPct = hasRequiredDocs
    ? Math.round((requiredDone / requiredTotal) * 100)
    : totalApplicable > 0
      ? Math.round((totalDone / totalApplicable) * 100)
      : 0;

  const nextRequiredUnchecked = requiredDocs.find((doc) => !checkedSet.has(doc.id)) ?? null;
  const nextOptionalUnchecked = optionalDocs.find((doc) => !checkedSet.has(doc.id)) ?? null;
  const nextUnchecked = nextRequiredUnchecked ?? nextOptionalUnchecked;

  return {
    requiredTotal,
    requiredDone,
    requiredRemaining,
    optionalTotal,
    optionalDone,
    optionalRemaining,
    totalApplicable,
    totalDone,
    totalRemaining,
    hasRequiredDocs,
    isRequiredReady,
    isAllChecked,
    progressPct,
    nextRequiredUnchecked,
    nextOptionalUnchecked,
    nextUnchecked,
  };
}
