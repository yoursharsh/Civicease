import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '../i18n';
import { switchLanguage } from '../i18n';
import { CATALOG_INDEX, loadServiceBySlug } from '../data/catalog';
import type { ServiceBlueprint } from '../types/service';

function makeValidService(slug = 'indian-passport'): ServiceBlueprint {
  return {
    id: 'svc-1',
    slug,
    category: 'IDENTITY',
    titleEn: 'Indian Passport',
    titleTe: 'భారతీయ పాస్‌పోర్ట్',
    summaryEn: 'Passport guide summary for fresh and renewal applications.',
    summaryTe: 'పాస్‌పోర్ట్ మార్గదర్శి వివరాలు.',
    officialPortalUrl: 'https://www.passportindia.gov.in',
    estimatedTimeEn: '15–30 days',
    estimatedTimeTe: '15–30 రోజులు',
    decisionTreeJson: [
      {
        id: 'speed',
        questionEn: 'How fast do you need it?',
        questionTe: 'మీకు ఎంత త్వరగా కావాలి?',
        options: [
          {
            value: 'normal',
            labelEn: 'Normal',
            labelTe: 'నార్మల్',
            hintEn: 'Standard processing',
            hintTe: 'సాధారణ ప్రక్రియ',
          },
        ],
      },
    ],
    feesJson: [
      {
        id: 'fee-normal',
        labelEn: 'Normal 36 Pages',
        labelTe: 'నార్మల్ 36 పేజీలు',
        amountInr: 1500,
        breakdownEn: '₹1,500 standard fee',
        breakdownTe: '₹1,500 ప్రామాణిక ఫీజు',
        when: { speed: ['normal'] },
      },
    ],
    documentsJson: [
      {
        id: 'doc-aadhaar',
        nameEn: 'Aadhaar Card',
        nameTe: 'ఆధార్ కార్డ్',
        required: true,
        originalsNeeded: true,
        attestationEn: 'Original + 1 photocopy',
        attestationTe: 'ఒరిజినల్ + 1 జిరాక్స్',
        alternativesEn: ['Voter ID'],
        alternativesTe: ['ఓటర్ ఐడి'],
        tipEn: 'Ensure name matches across proofs',
        tipTe: 'పేరు అన్ని పత్రాల్లో ఒకేలా ఉండాలి',
        when: { speed: ['normal'] },
      },
    ],
    stepsJson: [
      {
        order: 1,
        titleEn: 'Register online',
        titleTe: 'ఆన్‌లైన్‌లో రిజిస్టర్ చేయండి',
        detailEn: 'Create an account on passportindia.gov.in',
        detailTe: 'passportindia.gov.in లో ఖాతా సృష్టించండి',
      },
    ],
    rejectionTrapsJson: [
      {
        id: 'trap-name',
        titleEn: 'Name mismatch',
        titleTe: 'పేరు తేడా',
        whyEn: 'Initials must be expanded consistently',
        whyTe: 'ఇంటిపేరు పూర్తిగా ఉండాలి',
        fixEn: 'Match Aadhaar and 10th memo',
        fixTe: 'ఆధార్ మరియు 10వ మెమో సరిపోల్చండి',
        severity: 'high',
      },
    ],
    lastVerifiedAt: '2026-12-01T00:00:00.000Z',
    isActive: true,
  };
}

function makeMockResponse(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('FE-06, B-FIX-01 & B-FIX-03 — Strict Nested Blueprint Validation & Response-Body Timeout Classification', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.civicease.test');
  });

  afterEach(() => {
    cleanup();
    globalThis.fetch = originalFetch;
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('validates all 50 canonical frontend blueprints against isValidServiceBlueprint', async () => {
    const { isValidServiceBlueprint } = await import('../lib/api');
    expect(CATALOG_INDEX).toHaveLength(50);

    for (const summary of CATALOG_INDEX) {
      const blueprint = await loadServiceBySlug(summary.slug);
      expect(blueprint, `Expected blueprint for ${summary.slug}`).not.toBeNull();
      expect(
        isValidServiceBlueprint(blueprint, summary.slug),
        `Canonical blueprint "${summary.slug}" failed client runtime validation`,
      ).toBe(true);
    }
  });

  it('returns validated service blueprint (including zero and decimal fees) and created report for valid responses', async () => {
    const validSvc = makeValidService('digilocker-setup');
    validSvc.feesJson = [
      { ...validSvc.feesJson[0], id: 'free-fee', amountInr: 0 },
      { ...validSvc.feesJson[0], id: 'decimal-fee', amountInr: 45.5 },
    ];
    validSvc.documentsJson[0].alternativesEn = [];
    validSvc.documentsJson[0].alternativesTe = [];

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({ service: validSvc }), 200))
      .mockResolvedValueOnce(
        makeMockResponse(
          JSON.stringify({
            report: {
              id: 'rep-123',
              serviceSlug: 'digilocker-setup',
              issueType: 'OTHER',
              description: 'Valid correction report details',
              reporterEmail: null,
              status: 'OPEN',
              createdAt: '2026-12-29T00:00:00.000Z',
            },
          }),
          201,
        ),
      );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { api } = await import('../lib/api');

    const svc = await api.getService('digilocker-setup');
    expect(svc.slug).toBe('digilocker-setup');
    expect(svc.feesJson[0].amountInr).toBe(0);
    expect(svc.feesJson[1].amountInr).toBe(45.5);

    const rep = await api.submitReport({
      serviceSlug: 'digilocker-setup',
      issueType: 'OTHER',
      description: 'Valid correction report details',
    });
    expect(rep.id).toBe('rep-123');
    expect(rep.status).toBe('OPEN');
  });

  it('B-FIX-01: rejects incomplete decision questions, missing options, bad options, missing/non-numeric fees, bad docs/steps/traps/conditions', async () => {
    const { isValidServiceBlueprint, api } = await import('../lib/api');
    const base = makeValidService('indian-passport');
    expect(isValidServiceBlueprint(base, 'indian-passport')).toBe(true);

    // Judge Reproduction A: decisionTreeJson: [{}]
    const reproA = { ...structuredClone(base), decisionTreeJson: [{}] };
    expect(isValidServiceBlueprint(reproA, 'indian-passport')).toBe(false);

    // Judge Reproduction B: feesJson: [{}]
    const reproB = { ...structuredClone(base), feesJson: [{}] };
    expect(isValidServiceBlueprint(reproB, 'indian-passport')).toBe(false);

    // Question missing options
    const missingOptions = structuredClone(base);
    delete (missingOptions.decisionTreeJson[0] as unknown as Record<string, unknown>).options;
    expect(isValidServiceBlueprint(missingOptions, 'indian-passport')).toBe(false);

    // Invalid option object (missing labelTe)
    const badOption = structuredClone(base);
    badOption.decisionTreeJson[0].options[0].labelTe = '';
    expect(isValidServiceBlueprint(badOption, 'indian-passport')).toBe(false);

    // Non-numeric / negative / NaN fee amountInr
    const stringFee = structuredClone(base);
    (stringFee.feesJson[0] as unknown as Record<string, unknown>).amountInr = '1500';
    expect(isValidServiceBlueprint(stringFee, 'indian-passport')).toBe(false);

    const negFee = structuredClone(base);
    negFee.feesJson[0].amountInr = -10;
    expect(isValidServiceBlueprint(negFee, 'indian-passport')).toBe(false);

    // Invalid document object
    const badDoc = structuredClone(base);
    (badDoc.documentsJson[0] as unknown as Record<string, unknown>).required = 'yes';
    expect(isValidServiceBlueprint(badDoc, 'indian-passport')).toBe(false);

    // Invalid application step
    const badStep = structuredClone(base);
    badStep.stepsJson[0].order = 0;
    expect(isValidServiceBlueprint(badStep, 'indian-passport')).toBe(false);

    // Invalid conditional value array
    const badCondition = structuredClone(base);
    (badCondition.feesJson[0] as unknown as Record<string, unknown>).when = { speed: 'normal' };
    expect(isValidServiceBlueprint(badCondition, 'indian-passport')).toBe(false);

    // Invalid rejection guidance severity
    const badTrap = structuredClone(base);
    (badTrap.rejectionTrapsJson[0] as unknown as Record<string, unknown>).severity = 'low';
    expect(isValidServiceBlueprint(badTrap, 'indian-passport')).toBe(false);

    // Verify api.getService rejects both Judge reproductions with INVALID_RESPONSE
    globalThis.fetch = vi
      .fn()
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({ service: reproA }), 200))
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({ service: reproB }), 200)) as unknown as typeof fetch;

    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      name: 'ApiError',
      code: 'INVALID_RESPONSE',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      name: 'ApiError',
      code: 'INVALID_RESPONSE',
    });
  });

  it('B-FIX-01: falls back cleanly to local catalog guide when remote returns malformed feesJson:[{}] (never displays NaN)', async () => {
    const malformed = { ...makeValidService('pan-card'), feesJson: [{}] };
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(makeMockResponse(JSON.stringify({ service: malformed }), 200)) as unknown as typeof fetch;

    const { ServiceWorkspace } = await import('../pages/ServiceWorkspace');
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/service/pan-card']}>
          <Routes>
            <Route path="/service/:slug" element={<ServiceWorkspace />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByRole('heading', { level: 1, name: /PAN Card/i })).toBeInTheDocument();
    expect(document.body.textContent).not.toContain('NaN');
  });

  it('rejects HTTP 200 HTML, invalid JSON, and empty bodies with ApiError INVALID_JSON', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('<html><body>Not JSON</body></html>', { status: 200 }))
      .mockResolvedValueOnce(makeMockResponse('{broken json', 200))
      .mockResolvedValueOnce(makeMockResponse('', 200));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { api, ApiError } = await import('../lib/api');

    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      name: 'ApiError',
      code: 'INVALID_JSON',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      name: 'ApiError',
      code: 'INVALID_JSON',
    });
    await expect(
      api.submitReport({
        serviceSlug: 'indian-passport',
        issueType: 'OTHER',
        description: 'Valid correction report details',
      }),
    ).rejects.toBeInstanceOf(ApiError);
  });

  it('rejects missing service object, mismatched slug, and missing report object with INVALID_RESPONSE', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({}), 200))
      .mockResolvedValueOnce(
        makeMockResponse(JSON.stringify({ service: makeValidService('wrong-slug') }), 200),
      )
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({ ok: true }), 201));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { api } = await import('../lib/api');

    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    });
    await expect(
      api.submitReport({
        serviceSlug: 'indian-passport',
        issueType: 'OTHER',
        description: 'Valid correction report details',
      }),
    ).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    });
  });

  it('B-FIX-03: classifies fetch & response-body aborts as TIMEOUT, body stream errors as NETWORK_ERROR, HTTP errors accurately, and clears timers', async () => {
    const clearSpy = vi.spyOn(window, 'clearTimeout');
    const abortErr = new Error('The operation was aborted.');
    abortErr.name = 'AbortError';

    const bodyAbortRes = {
      ok: true,
      status: 200,
      text: vi.fn().mockRejectedValue(abortErr),
    } as unknown as Response;

    const bodyNetworkRes = {
      ok: true,
      status: 200,
      text: vi.fn().mockRejectedValue(new TypeError('network connection interrupted')),
    } as unknown as Response;

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({ error: 'Validation failed' }), 400))
      .mockResolvedValueOnce(makeMockResponse(JSON.stringify({ error: 'Not found' }), 404))
      .mockResolvedValueOnce(makeMockResponse('Internal Error', 500))
      .mockRejectedValueOnce(abortErr)
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(bodyAbortRes)
      .mockResolvedValueOnce(bodyNetworkRes);
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { api } = await import('../lib/api');

    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      status: 400,
      code: 'HTTP_ERROR',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      status: 404,
      code: 'HTTP_ERROR',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      status: 500,
      code: 'HTTP_ERROR',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      code: 'TIMEOUT',
    });
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      code: 'NETWORK_ERROR',
    });
    // B-FIX-03: response-body abort -> TIMEOUT
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      code: 'TIMEOUT',
    });
    // B-FIX-03: response-body interrupted stream -> NETWORK_ERROR
    await expect(api.getService('indian-passport')).rejects.toMatchObject({
      code: 'NETWORK_ERROR',
    });

    expect(clearSpy).toHaveBeenCalledTimes(7);
  });
});

describe('BE-02 & FE-06 — ReportModal Connected Validation, Composed Limits & Draft Preservation', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(async () => {
    vi.resetModules();
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.civicease.test');
    await switchLanguage('en');
  });

  afterEach(() => {
    cleanup();
    globalThis.fetch = originalFetch;
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  async function renderConnectedModal() {
    const { ReportModal } = await import('../components/service/ReportModal');
    return render(
      <ReportModal
        open={true}
        onClose={() => undefined}
        serviceSlug="indian-passport"
        serviceTitle="Indian Passport"
      />,
    );
  }

  it('rejects 9 meaningful chars, whitespace-only, and accepts 10 meaningful chars with surrounding whitespace', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      makeMockResponse(
        JSON.stringify({
          report: {
            id: 'rep-1',
            serviceSlug: 'indian-passport',
            issueType: 'FEE_CHANGED',
            description: '1234567890',
            reporterEmail: null,
            status: 'OPEN',
            createdAt: '2026-12-29T00:00:00.000Z',
          },
        }),
        201,
      ),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await renderConnectedModal();

    const desc = screen.getByLabelText(/Details/i);
    const submitBtn = screen.getByRole('button', { name: /Submit report/i });

    fireEvent.change(desc, { target: { value: '               ' } });
    fireEvent.click(submitBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(/at least 10 characters/i);
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(desc, { target: { value: '   123456789   ' } });
    fireEvent.click(submitBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(/at least 10 characters/i);
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(desc, { target: { value: '  1234567890  ' } });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/Thank you! Your report has been logged/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(String((fetchMock.mock.calls[0][1] as RequestInit).body));
    expect(body.description).toBe('1234567890');
  });

  it('enforces exact 999 / 1000 / 1001 composed length including source URL separator and updates counter', async () => {
    const fetchMock = vi.fn().mockImplementation(async (_url: string, init?: RequestInit) => {
      const sent = JSON.parse(String(init?.body ?? '{}')) as { description: string };
      return makeMockResponse(
        JSON.stringify({
          report: {
            id: 'rep-len',
            serviceSlug: 'indian-passport',
            issueType: 'FEE_CHANGED',
            description: sent.description,
            reporterEmail: null,
            status: 'OPEN',
            createdAt: '2026-12-29T00:00:00.000Z',
          },
        }),
        201,
      );
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const source = 'https://passportindia.gov.in/fee';
    const overhead = '\n\nSource: '.length + source.length;

    const { unmount } = await renderConnectedModal();

    const desc = screen.getByLabelText(/Details/i);
    const sourceInput = screen.getByLabelText(/Official source URL/i);
    const submitBtn = screen.getByRole('button', { name: /Submit report/i });

    fireEvent.change(desc, { target: { value: 'a'.repeat(1001 - overhead) } });
    fireEvent.change(sourceInput, { target: { value: source } });
    expect(screen.getByTestId('report-char-counter')).toHaveTextContent('1001 / 1000');
    fireEvent.click(submitBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent(/1000 characters or fewer/i);
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(desc, { target: { value: 'a'.repeat(1000 - overhead) } });
    expect(screen.getByTestId('report-char-counter')).toHaveTextContent('1000 / 1000');
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Thank you! Your report has been logged/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const sent1000 = JSON.parse(String((fetchMock.mock.calls[0][1] as RequestInit).body));
    expect(sent1000.description.length).toBe(1000);
    unmount();

    await renderConnectedModal();
    fireEvent.change(screen.getByLabelText(/Details/i), {
      target: { value: 'b'.repeat(999 - overhead) },
    });
    fireEvent.change(screen.getByLabelText(/Official source URL/i), { target: { value: source } });
    fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));
    expect(await screen.findByText(/Thank you! Your report has been logged/i)).toBeInTheDocument();
    const sent999 = JSON.parse(String((fetchMock.mock.calls[1][1] as RequestInit).body));
    expect(sent999.description.length).toBe(999);
  });

  it('rejects invalid URL and invalid optional email locally, including Telugu validation messages', async () => {
    const fetchMock = vi.fn();
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await renderConnectedModal();

    fireEvent.change(screen.getByLabelText(/Details/i), {
      target: { value: 'Valid description over ten chars' },
    });
    fireEvent.change(screen.getByLabelText(/Official source URL/i), {
      target: { value: 'ftp://invalid.gov.in' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/valid http:\/\/ or https:\/\//i);

    fireEvent.change(screen.getByLabelText(/Official source URL/i), {
      target: { value: 'https://passportindia.gov.in' },
    });
    fireEvent.change(screen.getByLabelText(/Your email/i), {
      target: { value: 'invalid-email' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/valid email address/i);
    expect(fetchMock).not.toHaveBeenCalled();

    await act(async () => {
      await switchLanguage('te');
    });
    fireEvent.click(screen.getByRole('button', { name: /రిపోర్ట్ పంపండి/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/సరైన ఇమెయిల్/i);
  });

  it('preserves user draft on body-read timeout and invalid response, and blocks duplicate concurrent submits', async () => {
    const abortErr = new Error('Body read timed out');
    abortErr.name = 'AbortError';
    const bodyTimeoutRes = {
      ok: true,
      status: 200,
      text: vi.fn().mockRejectedValue(abortErr),
    } as unknown as Response;

    let resolvePost!: (res: Response) => void;
    const deferredPost = new Promise<Response>((res) => {
      resolvePost = res;
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(bodyTimeoutRes)
      .mockResolvedValueOnce(new Response('<html>oops</html>', { status: 200 }))
      .mockReturnValueOnce(deferredPost);
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    await renderConnectedModal();

    const desc = screen.getByLabelText(/Details/i) as HTMLTextAreaElement;
    const sourceInput = screen.getByLabelText(/Official source URL/i) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/Your email/i) as HTMLInputElement;

    fireEvent.change(desc, { target: { value: 'Tatkaal fee notice updated on portal.' } });
    fireEvent.change(sourceInput, { target: { value: 'https://passportindia.gov.in' } });
    fireEvent.change(emailInput, { target: { value: 'citizen@example.com' } });

    // Body-read timeout -> shows timeout error and preserves draft
    fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/Request timed out/i);
    expect(desc.value).toBe('Tatkaal fee notice updated on portal.');

    // HTTP 200 HTML -> shows unexpected response error and preserves draft
    fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/unexpected server response/i);
    expect(screen.queryByText(/Thank you!/i)).not.toBeInTheDocument();
    expect(desc.value).toBe('Tatkaal fee notice updated on portal.');
    expect(sourceInput.value).toBe('https://passportindia.gov.in');
    expect(emailInput.value).toBe('citizen@example.com');

    // Rapid double-submit -> only ONE POST sent
    const form = desc.closest('form')!;
    fireEvent.submit(form);
    fireEvent.submit(form);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3));

    await act(async () => {
      resolvePost(
        makeMockResponse(
          JSON.stringify({
            report: {
              id: 'rep-dedup',
              serviceSlug: 'indian-passport',
              issueType: 'FEE_CHANGED',
              description: 'Tatkaal fee notice updated on portal.\n\nSource: https://passportindia.gov.in',
              reporterEmail: 'citizen@example.com',
              status: 'OPEN',
              createdAt: '2026-12-29T00:00:00.000Z',
            },
          }),
          201,
        ),
      );
      await Promise.resolve();
    });

    expect(await screen.findByText(/Thank you! Your report has been logged/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
