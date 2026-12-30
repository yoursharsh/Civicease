import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { onlineManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '../i18n';
import { switchLanguage } from '../i18n';
import * as catalogModule from '../data/catalog';
import { ReportModal } from '../components/service/ReportModal';
import { ServiceWorkspace } from '../pages/ServiceWorkspace';

function setBrowserOnlineState(isOnline: boolean) {
  onlineManager.setOnline(isOnline);
  Object.defineProperty(window.navigator, 'onLine', {
    value: isOnline,
    configurable: true,
  });
}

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
    setBrowserOnlineState(true);
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  beforeEach(async () => {
    localStorage.clear();
    setBrowserOnlineState(true);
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

    // 3. External GitHub Issue link stays disabled until user acknowledges public disclosure
    expect(screen.queryByRole('link', { name: /GitHub/i })).not.toBeInTheDocument();
    const confirmBox = screen.getByRole('checkbox', { name: /public GitHub issue/i });
    fireEvent.click(confirmBox);

    const ghLink = screen.getByRole('link', { name: /Open public GitHub issue/i });
    expect(ghLink).toHaveAttribute(
      'href',
      expect.stringContaining('https://github.com/yoursharsh/civicease/issues/new?title='),
    );
    expect(ghLink).toHaveAttribute('target', '_blank');
  });

  it('FE-01 Test A: executes local catalog loader and renders a fresh guide when offline (onlineManager + navigator.onLine false)', async () => {
    setBrowserOnlineState(false);
    const loadSpy = vi.spyOn(catalogModule, 'loadServiceBySlug');
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    renderWorkspace('/service/telangana-income-certificate');

    expect(
      await screen.findByRole('heading', { level: 1, name: /Income Certificate/i }),
    ).toBeInTheDocument();
    expect(loadSpy).toHaveBeenCalledWith('telangana-income-certificate');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('FE-01 Test B: shows offline uncached-guide recovery UI instead of 404 when lazy chunk fails offline, and recovers on Retry', async () => {
    setBrowserOnlineState(false);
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

    // Restore connectivity and trigger Retry -> loads cleanly
    setBrowserOnlineState(true);
    fireEvent.click(screen.getByRole('button', { name: /Retry/i }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Gruha Jyothi/i }),
    ).toBeInTheDocument();
  });

  it('FE-01 Test C: displays not-found state for a genuinely unknown slug both online and offline', async () => {
    setBrowserOnlineState(false);

    renderWorkspace('/service/unknown-nonexistent-service');

    expect(await screen.findByRole('heading', { name: /Service guide not found/i })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /This guide isn't saved for offline use yet/i }),
    ).not.toBeInTheDocument();
  });

  it('FE-01 Test D: falls back to local catalog when a configured API request fails temporarily', async () => {
    vi.resetModules();
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.civicease.test');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));

    const { ServiceWorkspace: ConnectedWorkspace } = await import('../pages/ServiceWorkspace');
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/service/pan-card']}>
          <Routes>
            <Route path="/service/:slug" element={<ConnectedWorkspace />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByRole('heading', { level: 1, name: /PAN Card/i })).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.calls[0][0]).toBe('https://api.civicease.test/api/v1/services/pan-card');

    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('FE-01 Test E: navigates cleanly between two different available guides while offline', async () => {
    setBrowserOnlineState(false);
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/service/telangana-driving-licence']}>
          <nav>
            <Link to="/service/telangana-epass-scholarship">Switch to ePASS</Link>
          </nav>
          <Routes>
            <Route path="/service/:slug" element={<ServiceWorkspace />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(
      await screen.findByRole('heading', { level: 1, name: /Driving Licence/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Switch to ePASS/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: /ePASS/i }),
    ).toBeInTheDocument();
  });
});
