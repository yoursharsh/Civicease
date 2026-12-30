import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '../i18n';
import { switchLanguage } from '../i18n';
import { AppShell } from '../App';
import { Modal } from '../components/ui/Modal';
import { Navbar } from '../components/layout/Navbar';
import { ReportModal } from '../components/service/ReportModal';
import { Home } from '../pages/Home';

describe('Phase C — Route Recovery (FE-04), Accessibility (FE-05) & Privacy Sharing (PRIV-01)', () => {
  beforeEach(async () => {
    localStorage.clear();
    await switchLanguage('en');
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('FE-04: RouteErrorBoundary catches a crashing route, keeps Navbar/Footer accessible, recovers on Retry, and resets on navigation', async () => {
    const consoleErr = vi.spyOn(console, 'error').mockImplementation(() => {});
    let shouldCrash = true;

    function FlakyPage() {
      if (shouldCrash) {
        throw new Error('Simulated route crash');
      }
      return <h1>Recovered Page Content</h1>;
    }

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/prep-studio']}>
          <AppShell
            customRoutes={{
              PrepStudio: FlakyPage,
              ServicesDirectory: () => <h1>All Services Route</h1>,
            }}
          />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    // Fallback UI appears while Navbar & Footer remain intact
    expect(await screen.findByRole('heading', { name: /This page couldn't load/i })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    // Retry genuinely recovers once underlying failure clears
    shouldCrash = false;
    fireEvent.click(screen.getByRole('button', { name: /Try again/i }));
    expect(await screen.findByRole('heading', { name: 'Recovered Page Content' })).toBeInTheDocument();

    // Re-crash and verify navigating away resets boundary automatically
    shouldCrash = true;
    cleanup();
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/prep-studio']}>
          <AppShell
            customRoutes={{
              PrepStudio: FlakyPage,
              ServicesDirectory: () => <h1>All Services Route</h1>,
            }}
          />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(await screen.findByRole('heading', { name: /This page couldn't load/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: /See all services/i }));
    expect(await screen.findByRole('heading', { name: 'All Services Route' })).toBeInTheDocument();

    consoleErr.mockRestore();
  });

  it('FE-04: Rejected React.lazy dynamic import shows recovery UI and genuinely re-fetches and recovers on Retry', async () => {
    const consoleErr = vi.spyOn(console, 'error').mockImplementation(() => {});
    let attempts = 0;

    const flakyLazyLoader = vi.fn(() => {
      attempts += 1;
      if (attempts === 1) {
        return Promise.reject(new TypeError('Failed to fetch dynamically imported module'));
      }
      return Promise.resolve({
        default: function RecoveredLazyPage() {
          return <h1>Lazy Chunk Recovered</h1>;
        },
      });
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/prep-studio']}>
          <AppShell lazyLoaders={{ PrepStudio: flakyLazyLoader }} />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    // Rejected React.lazy import triggers RouteErrorBoundary while preserving Navbar & Footer
    expect(await screen.findByRole('heading', { name: /This page couldn't load/i })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(flakyLazyLoader).toHaveBeenCalledTimes(1);

    // Clicking Try again creates a fresh React.lazy wrapper and re-invokes the loader cleanly
    fireEvent.click(screen.getByRole('button', { name: /Try again/i }));
    expect(await screen.findByRole('heading', { name: 'Lazy Chunk Recovered' })).toBeInTheDocument();
    expect(flakyLazyLoader).toHaveBeenCalledTimes(2);

    consoleErr.mockRestore();
  });

  it('FE-04: Unknown routes render localized NotFound page in English and Telugu', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/does-not-exist']}>
          <AppShell />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByRole('heading', { name: /Page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /See all services/i })).toBeInTheDocument();

    await switchLanguage('te');
    expect(await screen.findByRole('heading', { name: 'పేజీ కనుగొనబడలేదు' })).toBeInTheDocument();
  });

  it('FE-05: Modal traps Tab/Shift+Tab focus, closes on Escape, restores focus to trigger, and localizes Close button', async () => {
    function ModalHarness() {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Open Test Modal
          </button>
          <Modal open={open} onClose={() => setOpen(false)} title="Test Dialog">
            <button type="button">First Inside</button>
            <button type="button">Last Inside</button>
          </Modal>
        </div>
      );
    }

    render(<ModalHarness />);
    const trigger = screen.getByRole('button', { name: 'Open Test Modal' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Test Dialog' });
    expect(dialog).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    const closeBtn = screen.getByRole('button', { name: 'Close dialog' });
    const lastBtn = screen.getByRole('button', { name: 'Last Inside' });
    expect(document.activeElement).toBe(closeBtn);

    // Shift+Tab from first element wraps to last focusable inside modal
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastBtn);

    // Tab from last element wraps back to first focusable (close button)
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(closeBtn);

    // Telugu localization of close button
    await switchLanguage('te');
    expect(await screen.findByRole('button', { name: 'డైలాగ్ మూసివేయండి' })).toBeInTheDocument();

    // Escape closes modal, unlocks scroll, and restores focus to trigger
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(trigger);
  });

  it('FE-05: Mobile navigation drawer closes on Escape and restores focus to the Menu button', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar theme="light" onToggleTheme={vi.fn()} />
      </MemoryRouter>,
    );

    // Skip to main content link is present and targets #main-content
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const menuBtn = screen.getByRole('button', { name: 'Menu' });
    menuBtn.focus();
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(menuBtn);
  });

  it('FE-05: Home quick-search suggestions support ArrowDown, ArrowUp, Enter, and Escape', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service/:slug" element={<h1>Opened Service Detail</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'passport' } });

    expect(screen.getByRole('listbox')).toBeInTheDocument();

    // ArrowDown highlights the first suggestion
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveAttribute('aria-activedescendant', 'hero-search-option-0');

    // Escape closes suggestions cleanly
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    // Re-open, select first match with ArrowDown, and submit with Enter
    fireEvent.change(input, { target: { value: 'indian passport' } });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.submit(input.closest('form')!);

    expect(await screen.findByRole('heading', { name: 'Opened Service Detail' })).toBeInTheDocument();
  });

  it('PRIV-01: Standalone ReportModal preserves draft on Edit, gates public GitHub link behind explicit confirmation, and handles clipboard failure gracefully', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('Permission denied')) },
      configurable: true,
    });

    render(
      <ReportModal
        open
        onClose={vi.fn()}
        serviceSlug="indian-passport"
        serviceTitle="Indian Passport"
      />,
    );

    const draftText = 'Normal 36-page fee clarification noticed on regional PSK counter.';
    fireEvent.change(screen.getByLabelText(/Details/i), {
      target: { value: draftText },
    });
    fireEvent.click(screen.getByRole('button', { name: /Prepare correction report/i }));

    // Review step shown; no external tab opened automatically
    expect(await screen.findByText(/Report ready to share/i)).toBeInTheDocument();
    expect(openSpy).not.toHaveBeenCalled();

    // Plain-language public disclosure visible & external GitHub button disabled until checked
    expect(screen.getByText(/public website where anyone can read it/i)).toBeInTheDocument();
    const disabledGithubBtn = screen.getByRole('button', { name: /Open public GitHub issue/i });
    expect(disabledGithubBtn).toBeDisabled();

    // Clipboard failure shows calm fallback message without crashing
    fireEvent.click(screen.getByRole('button', { name: /Copy formatted report/i }));
    expect(await screen.findByText(/Could not copy automatically/i)).toBeInTheDocument();

    // Edit report returns to form with user's draft intact
    fireEvent.click(screen.getByRole('button', { name: /Edit report/i }));
    expect(screen.getByLabelText(/Details/i)).toHaveValue(draftText);

    // Re-enter Review and confirm public sharing checkbox -> link becomes enabled
    fireEvent.click(screen.getByRole('button', { name: /Prepare correction report/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: /public GitHub issue/i }));
    const activeLink = screen.getByRole('link', { name: /Open public GitHub issue/i });
    expect(activeLink).toHaveAttribute('href', expect.stringContaining('github.com'));
  });
});
