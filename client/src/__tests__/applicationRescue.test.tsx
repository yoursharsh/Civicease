import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n';
import { switchLanguage } from '../i18n';
import { ApplicationRescue } from '../pages/ApplicationRescue';

type Deferred<T> = {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (err: Error) => void;
};

function createDeferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (err: Error) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const pendingJobs: Array<Deferred<Uint8Array>> = [];

vi.mock('../lib/docPrep/workerClient', () => ({
  createPdfWorkerHandle: () => ({
    assemble: vi.fn(),
    generateRtiPdf: vi.fn(() => {
      const deferred = createDeferred<Uint8Array>();
      pendingJobs.push(deferred);
      return deferred.promise;
    }),
    terminate: vi.fn(),
  }),
}));

describe('ApplicationRescue — Mid-Flight Input Edit Race Regression', () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(async () => {
    pendingJobs.length = 0;
    await switchLanguage('en');
    URL.createObjectURL = vi.fn(() => 'blob:mock-rti-pdf');
    URL.revokeObjectURL = vi.fn();
  });

  it('re-enables Generate button immediately on mid-flight edit and discards the stale PDF result', async () => {
    render(
      <MemoryRouter initialEntries={['/rescue']}>
        <ApplicationRescue />
      </MemoryRouter>,
    );

    // Fill all required fields
    fireEvent.change(screen.getByLabelText(/Application \/ ARN \/ Transaction No\./i), {
      target: { value: 'IC022699887766' },
    });
    fireEvent.change(screen.getByLabelText(/Applicant full name/i), {
      target: { value: 'Ravi Kumar' },
    });
    fireEvent.change(screen.getByLabelText(/Complete postal address/i), {
      target: { value: 'H.No. 4-2-118, Madhapur, Hyderabad 500081' },
    });
    fireEvent.change(screen.getByLabelText(/Concerned Office \/ Mandal \/ District/i), {
      target: { value: 'Serilingampally Mandal, Ranga Reddy' },
    });

    const generateBtn = screen.getByRole('button', { name: /Generate Print-Ready A4 RTI PDF/i });
    expect(generateBtn).toBeEnabled();

    // Start generation -> button becomes disabled while worker job #1 is in flight
    fireEvent.click(generateBtn);
    expect(pendingJobs).toHaveLength(1);
    expect(screen.getByRole('button', { name: /Building A4 PDF locally/i })).toBeDisabled();

    // Edit applicant name WHILE job #1 is still in flight
    fireEvent.change(screen.getByLabelText(/Applicant full name/i), {
      target: { value: 'Ravi Kumar Reddy' },
    });

    // Generate button MUST be immediately re-enabled and usable again
    const enabledBtn = screen.getByRole('button', { name: /Generate Print-Ready A4 RTI PDF/i });
    expect(enabledBtn).toBeEnabled();

    // Resolve stale worker job #1 -> stale PDF must NOT be published and button must remain enabled
    await act(async () => {
      pendingJobs[0].resolve(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]));
      await Promise.resolve();
    });

    expect(screen.queryByRole('link', { name: /Download A4 RTI PDF/i })).not.toBeInTheDocument();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /Generate Print-Ready A4 RTI PDF/i })).toBeEnabled();

    // Trigger a fresh generation -> resolves cleanly and publishes the download link
    fireEvent.click(screen.getByRole('button', { name: /Generate Print-Ready A4 RTI PDF/i }));
    expect(pendingJobs).toHaveLength(2);

    await act(async () => {
      pendingJobs[1].resolve(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]));
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Download A4 RTI PDF/i })).toBeInTheDocument();
    });
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
  });

  it('switches cleanly between Telangana Aarogyasri (State) and National ABHA (Central NHA) authorities for abha-aarogyasri-health-card', () => {
    render(
      <MemoryRouter initialEntries={['/rescue?service=abha-aarogyasri-health-card']}>
        <ApplicationRescue />
      </MemoryRouter>,
    );

    const stateBtn = screen.getByRole('button', { name: /Telangana Rajiv Aarogyasri \(State\)/i });
    const centralBtn = screen.getByRole('button', { name: /National ABHA Health ID \(Central NHA\)/i });
    expect(stateBtn).toHaveAttribute('aria-pressed', 'true');
    expect(centralBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText(/Telangana State Authority/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open tsic\.telangana\.gov\.in/i })).toBeInTheDocument();

    fireEvent.click(centralBtn);
    expect(centralBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Central Govt Authority/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open rtionline\.gov\.in/i })).toBeInTheDocument();
    expect(screen.getByText(/abdm@nha\.gov\.in/i)).toBeInTheDocument();
  });

  it('FUN-05: renders honest verdict-specific Personal Application Timeline for within-window, overdue, rejected, not-delivered, invalid/future dates, authority switch, and Telugu with zero persistence', async () => {
    function isoDaysOffset(daysOffset: number): string {
      const d = new Date();
      d.setDate(d.getDate() + daysOffset);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    render(
      <MemoryRouter initialEntries={['/rescue?service=telangana-income-certificate']}>
        <ApplicationRescue />
      </MemoryRouter>,
    );

    // Default date is 20 days ago -> Income Certificate SLA is 7/10 days -> OVERDUE timeline
    const timeline = screen.getByTestId('application-timeline');
    expect(timeline).toHaveTextContent(/Based on the information you entered/i);
    expect(timeline).toHaveTextContent(/This is an estimate, not a live government status/i);
    expect(timeline).toHaveTextContent(/Expected processing window passed/i);
    expect(timeline).toHaveTextContent(/Follow-up suggested now/i);

    // Switch date to 2 days ago -> WITHIN_SLA timeline
    const dateInput = screen.getByLabelText(/Date submitted/i);
    fireEvent.change(dateInput, { target: { value: isoDaysOffset(-2) } });
    expect(screen.getByTestId('application-timeline')).toHaveTextContent(/Expected processing window/i);
    expect(screen.getByTestId('application-timeline')).not.toHaveTextContent(
      /Expected processing window passed/i,
    );

    // Future date -> hides misleading timeline and shows calm invalid-date prompt
    fireEvent.change(dateInput, { target: { value: isoDaysOffset(5) } });
    expect(screen.queryByTestId('application-timeline')).not.toBeInTheDocument();
    expect(screen.getByTestId('application-timeline-invalid')).toHaveTextContent(
      /Enter a valid submission date/i,
    );

    // Restore valid date, test REJECTED and NOT_DELIVERED verdicts
    fireEvent.change(dateInput, { target: { value: isoDaysOffset(-5) } });
    fireEvent.click(screen.getByRole('button', { name: /Rejected Unfairly/i }));
    expect(screen.getByTestId('application-timeline')).toHaveTextContent(
      /Application reported as rejected/i,
    );
    expect(screen.getByTestId('application-timeline')).not.toHaveTextContent(
      /Expected processing window/i,
    );

    fireEvent.click(screen.getByRole('button', { name: /Approved, Not Delivered/i }));
    expect(screen.getByTestId('application-timeline')).toHaveTextContent(
      /Dispatch and delivery follow-up/i,
    );

    // Language switch updates timeline milestones cleanly to Telugu
    await switchLanguage('te');
    expect(await screen.findByText('దరఖాస్తు ఫాలో-అప్ టైమ్‌లైన్')).toBeInTheDocument();
    expect(screen.getByTestId('application-timeline')).toHaveTextContent(
      /ఇది అంచనా మాత్రమే, ప్రత్యక్ష ప్రభుత్వ స్థితి కాదు/,
    );

    // Zero application data persisted to localStorage
    expect(
      Object.keys(localStorage).filter((k) => k !== 'civicease-lang'),
    ).toEqual([]);
  });

  it('E-02 UI reproduction (A01, A02, A10, A11): blocks verified SLA verdicts, mailto link, and copy button on future and empty dates', () => {
    function isoDaysOffset(daysOffset: number): string {
      const d = new Date();
      d.setDate(d.getDate() + daysOffset);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    render(
      <MemoryRouter initialEntries={['/rescue?service=telangana-income-certificate']}>
        <ApplicationRescue />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/Application \/ ARN \/ Transaction No\./i), {
      target: { value: 'DEMO12345' },
    });

    const dateInput = screen.getByLabelText(/Date submitted/i);

    // Future date -> no "Within Official SLA", no "0 days" elapsed verdict, no actionable mailto link, copy disabled
    fireEvent.change(dateInput, { target: { value: isoDaysOffset(7) } });
    expect(screen.queryByText(/Within Official SLA/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Delayed Beyond SLA/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Open in Email App/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Email Text/i })).toBeDisabled();

    // Empty date -> same neutral validation state
    fireEvent.change(dateInput, { target: { value: '' } });
    expect(screen.queryByText(/Within Official SLA/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Delayed Beyond SLA/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Open in Email App/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Email Text/i })).toBeDisabled();
  });

  it('A12–A22, A24: invalidates prior actionable output on invalid date, restores on valid date, syncs service/status/clipboard/mailto, enforces RTI validation, and localizes EN/TE', async () => {
    function isoDaysOffset(daysOffset: number): string {
      const d = new Date();
      d.setDate(d.getDate() + daysOffset);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    const writeTextSpy = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextSpy },
      configurable: true,
    });

    render(
      <MemoryRouter initialEntries={['/rescue?service=telangana-income-certificate']}>
        <ApplicationRescue />
      </MemoryRouter>,
    );

    const appInput = screen.getByLabelText(/Application \/ ARN \/ Transaction No\./i);
    const dateInput = screen.getByLabelText(/Date submitted/i);
    const serviceSelect = screen.getByLabelText(/Government service/i);

    // A14: Valid default date + missing application number -> mailto disabled, missing-app notice shown, copy still allowed
    expect(screen.queryByRole('link', { name: /Open in Email App/i })).not.toBeInTheDocument();
    expect(screen.getByText(/Enter your Application No\. in Step 1 first/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Email Text/i })).toBeEnabled();

    // Fill application number + RTI fields and generate a PDF first
    fireEvent.change(appInput, { target: { value: 'DEMO12345' } });
    fireEvent.change(screen.getByLabelText(/Applicant full name/i), {
      target: { value: 'Demo Citizen' },
    });
    fireEvent.change(screen.getByLabelText(/Complete postal address/i), {
      target: { value: 'H.No. 1-2-3, Hyderabad 500081' },
    });
    fireEvent.change(screen.getByLabelText(/Concerned Office \/ Mandal \/ District/i), {
      target: { value: 'Serilingampally Mandal' },
    });

    // Generate valid RTI PDF
    fireEvent.click(screen.getByRole('button', { name: /Generate Print-Ready A4 RTI PDF/i }));
    await act(async () => {
      pendingJobs[0].resolve(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]));
      await Promise.resolve();
    });
    expect(await screen.findByRole('link', { name: /Download A4 RTI PDF/i })).toBeInTheDocument();

    // A12 & A15: Change valid date to future date -> invalidates PDF output, removes mailto link, disables copy, blocks new RTI PDF generation
    fireEvent.change(dateInput, { target: { value: isoDaysOffset(5) } });
    expect(screen.queryByRole('link', { name: /Download A4 RTI PDF/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Open in Email App/i })).not.toBeInTheDocument();
    expect(screen.getByTestId('rescue-invalid-date-summary')).toHaveTextContent(
      /Valid Submission Date Needed/i,
    );
    expect(screen.getByTestId('rescue-invalid-date-summary')).not.toHaveTextContent(/\b0 days\b/i);
    expect(screen.getByTestId('rescue-invalid-date-summary')).toHaveTextContent(/Elapsed\s*—/i);
    expect(screen.getByTestId('application-timeline-invalid')).toBeInTheDocument();
    expect(screen.getByTestId('grievance-invalid-date-notice')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Email Text/i })).toBeDisabled();

    // Clicking Generate RTI PDF on invalid date must NOT dispatch worker job
    fireEvent.click(screen.getByRole('button', { name: /Generate Print-Ready A4 RTI PDF/i }));
    expect(pendingJobs).toHaveLength(1);

    // A18 & A19: Telugu validation state for future & empty date
    await act(async () => {
      await switchLanguage('te');
    });
    expect(screen.getByTestId('rescue-invalid-date-summary')).toHaveTextContent(
      /సరైన దరఖాస్తు తేదీ అవసరం/,
    );
    expect(screen.getByTestId('grievance-invalid-date-notice')).toHaveTextContent(
      /ఖచ్చితమైన ఇమెయిల్ డ్రాఫ్ట్/,
    );
    fireEvent.change(dateInput, { target: { value: '' } });
    expect(screen.getByTestId('rescue-invalid-date-summary')).toHaveTextContent(
      /సమర్పించిన తేదీని నమోదు చేయండి/,
    );

    await act(async () => {
      await switchLanguage('en');
    });

    // A13 & A22: Correcting date to 15 days ago restores consistent OVERDUE summary, timeline, mailto & copy
    fireEvent.change(dateInput, { target: { value: isoDaysOffset(-15) } });
    expect(screen.getByTestId('rescue-diagnosis-summary')).toHaveTextContent(
      /SLA Breached \(\+5 Days Overdue\)/i,
    );
    expect(screen.getByTestId('application-timeline')).toHaveTextContent(
      /exceeded by 5 days \(15 days elapsed\)/i,
    );
    const overdueSubject = screen.getByTestId('grievance-email-subject').textContent ?? '';
    const overdueBody = screen.getByTestId('grievance-email-body').textContent ?? '';
    expect(overdueSubject).toContain('5 Days Beyond 10-Day SLA');
    expect(overdueSubject).not.toContain('15 Days');

    // A20: Encoded mailto matches visible draft exactly
    const mailtoLink = screen.getByRole('link', { name: /Open in Email App/i });
    const parsedMailto = new URL(mailtoLink.getAttribute('href') ?? '');
    expect(parsedMailto.searchParams.get('subject')).toBe(overdueSubject);
    expect(parsedMailto.searchParams.get('body')).toBe(overdueBody);

    // A21: Copied text matches visible draft exactly
    fireEvent.click(screen.getByRole('button', { name: /Copy Email Text/i }));
    await waitFor(() => expect(writeTextSpy).toHaveBeenCalledTimes(1));
    expect(writeTextSpy).toHaveBeenCalledWith(
      `To: meesevasupport@telangana.gov.in\nSubject: ${overdueSubject}\n\n${overdueBody}`,
    );

    // A16: Switching service to Indian Passport (30-day SLA) turns 15-day-old Pending into WITHIN_SLA neutral enquiry
    fireEvent.change(serviceSelect, { target: { value: 'indian-passport' } });
    expect(screen.getByTestId('rescue-diagnosis-summary')).toHaveTextContent(/Within Official SLA/i);
    expect(screen.getByTestId('grievance-email-subject')).toHaveTextContent(
      /Application Status Enquiry: Indian Passport \(Ref: DEMO12345\)/i,
    );

    // A17: Switching status to Rejected and Not Delivered updates subject & body accurately
    fireEvent.click(screen.getByRole('button', { name: /Rejected Unfairly/i }));
    expect(screen.getByTestId('grievance-email-subject')).toHaveTextContent(
      /Request for Written Rejection Grounds/i,
    );

    fireEvent.click(screen.getByRole('button', { name: /Approved, Not Delivered/i }));
    expect(screen.getByTestId('grievance-email-subject')).toHaveTextContent(
      /Request for Delivery of Approved Certificate/i,
    );
    expect(screen.getByTestId('grievance-email-subject')).not.toHaveTextContent(/Delayed Beyond SLA/i);

    // A24: Authority variant switch preserves truthful draft & authority routing
    fireEvent.change(serviceSelect, { target: { value: 'abha-aarogyasri-health-card' } });
    fireEvent.click(screen.getByRole('button', { name: /National ABHA Health ID \(Central NHA\)/i }));
    expect(screen.getByRole('link', { name: /Open in Email App/i }).getAttribute('href')).toContain(
      'abdm%40nha.gov.in',
    );
  });
});
