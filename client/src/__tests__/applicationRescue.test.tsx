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
});
