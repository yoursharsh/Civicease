import type { OutdatedReportRecord, ReportIssueType, ServiceBlueprint } from '../types/service';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

export const hasConfiguredApi = Boolean(API_BASE);

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function requestJson<T>(
  path: string,
  options: RequestInit & { timeoutMs?: number } = {},
): Promise<T> {
  const { timeoutMs = 8000, ...init } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers ?? {}),
      },
    });

    const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
    if (!res.ok) {
      throw new ApiError(res.status, data.error || `Request failed (${res.status})`);
    }
    return data;
  } finally {
    window.clearTimeout(timer);
  }
}

export const api = {
  getService: async (slug: string) => {
    const data = await requestJson<{ service: ServiceBlueprint }>(`/api/v1/services/${slug}`, {
      timeoutMs: 4000,
    });
    return data.service;
  },

  submitReport: async (payload: {
    serviceSlug: string;
    issueType: ReportIssueType;
    description: string;
    reporterEmail?: string;
  }) => {
    const data = await requestJson<{ report: OutdatedReportRecord }>('/api/v1/reports', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.report;
  },
};
