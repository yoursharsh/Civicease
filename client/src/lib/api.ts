import type {
  ConditionMap,
  DecisionQuestion,
  FeeTier,
  OutdatedReportRecord,
  RejectionTrap,
  ReportIssueType,
  ServiceBlueprint,
  ServiceDocument,
  ServiceStep,
} from '../types/service';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

export const hasConfiguredApi = Boolean(API_BASE);

export type ApiErrorCode =
  | 'HTTP_ERROR'
  | 'INVALID_JSON'
  | 'INVALID_RESPONSE'
  | 'NETWORK_ERROR'
  | 'TIMEOUT';

const VALID_REPORT_ISSUE_TYPES = new Set<string>([
  'FEE_CHANGED',
  'DOC_CHANGED',
  'BROKEN_LINK',
  'OTHER',
]);

const VALID_REPORT_STATUSES = new Set<string>(['OPEN', 'REVIEWED', 'RESOLVED']);

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code: ApiErrorCode = 'HTTP_ERROR',
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === 'string';
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isValidHttpUrl(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isValidDateString(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  return !Number.isNaN(new Date(value).getTime());
}

function isValidConditionMap(value: unknown): value is ConditionMap | undefined {
  if (value === undefined) return true;
  if (!isPlainRecord(value)) return false;
  return Object.entries(value).every(
    ([questionId, allowedValues]) =>
      isNonEmptyString(questionId) &&
      Array.isArray(allowedValues) &&
      allowedValues.length > 0 &&
      allowedValues.every(isNonEmptyString),
  );
}

function isValidDecisionOption(value: unknown): boolean {
  if (!isPlainRecord(value)) return false;
  return (
    isNonEmptyString(value.value) &&
    isNonEmptyString(value.labelEn) &&
    isNonEmptyString(value.labelTe) &&
    isOptionalString(value.hintEn) &&
    isOptionalString(value.hintTe)
  );
}

function isValidDecisionQuestion(value: unknown): value is DecisionQuestion {
  if (!isPlainRecord(value)) return false;
  return (
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.questionEn) &&
    isNonEmptyString(value.questionTe) &&
    Array.isArray(value.options) &&
    value.options.length > 0 &&
    value.options.every(isValidDecisionOption)
  );
}

function isValidFeeTier(value: unknown): value is FeeTier {
  if (!isPlainRecord(value)) return false;
  return (
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.labelEn) &&
    isNonEmptyString(value.labelTe) &&
    typeof value.amountInr === 'number' &&
    Number.isFinite(value.amountInr) &&
    value.amountInr >= 0 &&
    isNonEmptyString(value.breakdownEn) &&
    isNonEmptyString(value.breakdownTe) &&
    isOptionalString(value.noteEn) &&
    isOptionalString(value.noteTe) &&
    isValidConditionMap(value.when)
  );
}

function isValidServiceDocument(value: unknown): value is ServiceDocument {
  if (!isPlainRecord(value)) return false;
  return (
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.nameEn) &&
    isNonEmptyString(value.nameTe) &&
    typeof value.required === 'boolean' &&
    typeof value.originalsNeeded === 'boolean' &&
    isNonEmptyString(value.attestationEn) &&
    isNonEmptyString(value.attestationTe) &&
    isStringArray(value.alternativesEn) &&
    isStringArray(value.alternativesTe) &&
    isNonEmptyString(value.tipEn) &&
    isNonEmptyString(value.tipTe) &&
    isValidConditionMap(value.when)
  );
}

function isValidServiceStep(value: unknown): value is ServiceStep {
  if (!isPlainRecord(value)) return false;
  return (
    typeof value.order === 'number' &&
    Number.isInteger(value.order) &&
    value.order >= 1 &&
    isNonEmptyString(value.titleEn) &&
    isNonEmptyString(value.titleTe) &&
    isNonEmptyString(value.detailEn) &&
    isNonEmptyString(value.detailTe) &&
    isValidConditionMap(value.when)
  );
}

function isValidRejectionTrap(value: unknown): value is RejectionTrap {
  if (!isPlainRecord(value)) return false;
  return (
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.titleEn) &&
    isNonEmptyString(value.titleTe) &&
    isNonEmptyString(value.whyEn) &&
    isNonEmptyString(value.whyTe) &&
    isNonEmptyString(value.fixEn) &&
    isNonEmptyString(value.fixTe) &&
    (value.severity === 'high' || value.severity === 'medium') &&
    isValidConditionMap(value.when)
  );
}

export function isValidServiceBlueprint(
  value: unknown,
  expectedSlug: string,
): value is ServiceBlueprint {
  if (!isPlainRecord(value)) return false;
  if (value.slug !== expectedSlug) return false;
  if (!isNonEmptyString(value.titleEn) || !isNonEmptyString(value.titleTe)) return false;
  if (!isNonEmptyString(value.summaryEn) || !isNonEmptyString(value.summaryTe)) return false;
  if (!isValidHttpUrl(value.officialPortalUrl)) return false;
  if (!isNonEmptyString(value.estimatedTimeEn) || !isNonEmptyString(value.estimatedTimeTe)) {
    return false;
  }
  if (!isValidDateString(value.lastVerifiedAt)) return false;
  if (
    !Array.isArray(value.decisionTreeJson) ||
    value.decisionTreeJson.length === 0 ||
    !value.decisionTreeJson.every(isValidDecisionQuestion)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.feesJson) ||
    value.feesJson.length === 0 ||
    !value.feesJson.every(isValidFeeTier)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.documentsJson) ||
    value.documentsJson.length === 0 ||
    !value.documentsJson.every(isValidServiceDocument)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.stepsJson) ||
    value.stepsJson.length === 0 ||
    !value.stepsJson.every(isValidServiceStep)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.rejectionTrapsJson) ||
    value.rejectionTrapsJson.length === 0 ||
    !value.rejectionTrapsJson.every(isValidRejectionTrap)
  ) {
    return false;
  }
  return true;
}

function isValidCreatedReport(value: unknown, expectedSlug: string): value is OutdatedReportRecord {
  if (!isPlainRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (value.serviceSlug !== expectedSlug) return false;
  if (typeof value.issueType !== 'string' || !VALID_REPORT_ISSUE_TYPES.has(value.issueType)) {
    return false;
  }
  if (typeof value.status !== 'string' || !VALID_REPORT_STATUSES.has(value.status)) {
    return false;
  }
  return true;
}

function extractErrorMessage(rawText: string, status: number): string {
  if (rawText.trim()) {
    try {
      const parsed: unknown = JSON.parse(rawText);
      if (isPlainRecord(parsed) && typeof parsed.error === 'string' && parsed.error.trim()) {
        return parsed.error.trim();
      }
    } catch {
      // Fall back to status-based error when error body is non-JSON
    }
  }
  return `Request failed (${status})`;
}

async function requestJson(
  path: string,
  options: RequestInit & { timeoutMs?: number } = {},
): Promise<unknown> {
  const { timeoutMs = 8000, ...init } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    let res: Response;
    let rawText: string;
    try {
      res = await fetch(`${API_BASE}${path}`, {
        ...init,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(init.headers ?? {}),
        },
      });
      rawText = await res.text();
    } catch (err) {
      if (err instanceof ApiError) {
        throw err;
      }
      if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
        throw new ApiError(0, 'Request timed out', 'TIMEOUT');
      }
      throw new ApiError(0, 'Network request failed', 'NETWORK_ERROR');
    }

    if (!res.ok) {
      throw new ApiError(res.status, extractErrorMessage(rawText, res.status), 'HTTP_ERROR');
    }

    if (!rawText.trim()) {
      throw new ApiError(res.status, 'Empty JSON response from server', 'INVALID_JSON');
    }

    try {
      return JSON.parse(rawText) as unknown;
    } catch {
      throw new ApiError(res.status, 'Invalid JSON response from server', 'INVALID_JSON');
    }
  } finally {
    window.clearTimeout(timer);
  }
}

export const api = {
  getService: async (slug: string): Promise<ServiceBlueprint> => {
    const data = await requestJson(`/api/v1/services/${slug}`, {
      timeoutMs: 4000,
    });
    if (!isPlainRecord(data) || !isValidServiceBlueprint(data.service, slug)) {
      throw new ApiError(200, 'Invalid service response payload', 'INVALID_RESPONSE');
    }
    return data.service;
  },

  submitReport: async (payload: {
    serviceSlug: string;
    issueType: ReportIssueType;
    description: string;
    reporterEmail?: string;
  }): Promise<OutdatedReportRecord> => {
    const data = await requestJson('/api/v1/reports', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (!isPlainRecord(data) || !isValidCreatedReport(data.report, payload.serviceSlug)) {
      throw new ApiError(200, 'Invalid report creation response', 'INVALID_RESPONSE');
    }
    return data.report;
  },
};
