import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '../i18n';
import { switchLanguage } from '../i18n';
import * as catalogModule from '../data/catalog';
import { ReportModal } from '../components/service/ReportModal';
import { ServiceWorkspace } from '../pages/ServiceWorkspace';

function renderWorkspace(initialPath = '/service/indian-passport') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/service/:slug" element={<ServiceWorkspace />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('ServiceWorkspace UI, Standalone ReportModal & Offline Fallback', () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(async () => {
    localStorage.clear();
    await switchLanguage('en');
    vi.restoreAllMocks();
  });

  it('renders seamlessly from local catalog without network fetch, updates fee on decision tap, and persists checks to localStorage', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    renderWorkspace('/service/indian-passport');

    // Renders Indian Passport guide cleanly from bundled catalog without hitting network when VITE_API_BASE_URL is unset
    expect(await screen.findByRole('heading', { name: 'Indian Passport' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '₹1,500' })).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    // Tap Tatkaal option -> fee updates dynamically from ₹1,500 to ₹3,500
    const tatkaalBtn = screen.getByRole('button', { name: /Tatkaal/i });
    fireEvent.click(tatkaalBtn);
    expect(screen.getByRole('heading', { name: '₹3,500' })).toBeInTheDocument();

    // Check first document -> persisted immediately to localStorage
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    expect(checkboxes[0]).toHaveAttribute('aria-checked', 'true');

    const stored = JSON.parse(localStorage.getItem('civicease-progress-v1') || '{}');
    expect(stored['indian-passport'].checkedDocIds).toHaveLength(1);
    expect(stored['indian-passport'].answersJson.speed).toBe('tatkaal');

    // Switching to Telugu preserves checked state and renders Telugu heading
    await switchLanguage('te');
    expect(await screen.findByRole('heading', { name: 'భారతీయ పాస్‌పోర్ట్' })).toBeInTheDocument();
    expect(screen.getAllByRole('checkbox')[0]).toHaveAttribute('aria-checked', 'true');
  });

  it('submits ReportModal cleanly in standalone mode with Copy, Download .txt, and GitHub Issue actions and zero error banner', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    URL.createObjectURL = vi.fn(() => 'blob:mock-report');
    URL.revokeObjectURL = vi.fn();

    render(
      <ReportModal
        open
        onClose={vi.fn()}
        serviceSlug="telangana-income-certificate"
        serviceTitle="Income Certificate — Telangana MeeSeva"
      />,
    );

    fireEvent.change(screen.getByLabelText(/Details/i), {
      target: { value: 'MeeSeva updated the Category B fee to ₹45 on the counter notice board.' },
    });
    fireEvent.change(screen.getByLabelText(/Official source URL/i), {
      target: { value: 'https://ts.meeseva.telangana.gov.in' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Prepare correction report/i }));

    expect(await screen.findByText(/Report ready to share/i)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    // 1. Copy Formatted Report
    fireEvent.click(screen.getByRole('button', { name: /Copy formatted report/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain('telangana-income-certificate');

    // 2. Download .txt Report (prevent jsdom anchor navigation warning while asserting exact download link)
    let downloadedName = '';
    let downloadedHref = '';
    const anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloadedName = this.download;
        downloadedHref = this.href;
      });
    fireEvent.click(screen.getByRole('button', { name: /Download \.txt report/i }));
    expect(anchorClickSpy).toHaveBeenCalledTimes(1);
    expect(downloadedName).toBe('civicease-report-telangana-income-certificate.txt');
    expect(downloadedHref).toBe('blob:mock-report');
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-report');

    // 3. Submit via GitHub Issue link
    const ghLink = screen.getByRole('link', { name: /Submit via GitHub Issue/i });
    expect(ghLink).toHaveAttribute('href', expect.stringContaining('https://github.com/yoursharsh/civicease/issues/new?title='));
    expect(ghLink).toHaveAttribute('target', '_blank');
  });

  it('shows a graceful offline uncached-guide fallback with Retry instead of 404 when a known lazy category chunk fails offline', async () => {
    vi.spyOn(catalogModule, 'loadServiceBySlug').mockRejectedValueOnce(
      new TypeError('Failed to fetch dynamically imported module'),
    );

    renderWorkspace('/service/telangana-gruha-jyothi');

    expect(
      await screen.findByRole('heading', { name: /This guide isn't saved for offline use yet/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All services/i })).toBeInTheDocument();
    expect(screen.queryByText(/Service guide not found/i)).not.toBeInTheDocument();
  });
});
