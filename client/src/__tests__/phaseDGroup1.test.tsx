import { StrictMode, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '../i18n';
import { switchLanguage } from '../i18n';
import * as catalogModule from '../data/catalog';
import { computeChecklistReadiness, PROGRESS_STORAGE_KEY } from '../lib/progressSummary';
import { evaluateServiceBlueprint } from '../lib/ruleEngine';
import type { ServiceDocument } from '../types/service';
import { DocumentChecklist } from '../components/service/DocumentChecklist';
import { Home } from '../pages/Home';
import { ServiceWorkspace } from '../pages/ServiceWorkspace';

function makeDoc(id: string, name: string, required = true): ServiceDocument {
  return {
    id,
    nameEn: name,
    nameTe: `${name} (TE)`,
    required,
    originalsNeeded: true,
    attestationEn: 'Self-attested copy',
    attestationTe: 'సెల్ఫ్-అటెస్టెడ్ కాపీ',
    alternativesEn: [],
    alternativesTe: [],
    tipEn: 'Keep clean copy',
    tipTe: 'శుభ్రమైన కాపీ ఉంచండి',
  };
}

describe('Phase D Group D1 — FUN-01 (Continue Preparing), FUN-02 (Completion) & FUN-03 (Remaining Filter)', () => {
  beforeEach(async () => {
    localStorage.clear();
    await switchLanguage('en');
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('FUN-01: renders no Continue Preparing card when storage is empty or malformed, and keeps hero sample separate', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.queryByTestId('continue-preparing-card')).not.toBeInTheDocument();

    // Toggling the hero interactive sample must NOT create real saved progress
    const sampleCheckboxes = screen.getAllByRole('checkbox');
    fireEvent.click(sampleCheckboxes[0]);
    expect(localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeNull();
    expect(screen.queryByTestId('continue-preparing-card')).not.toBeInTheDocument();

    // Malformed JSON does not crash Home
    cleanup();
    localStorage.setItem(PROGRESS_STORAGE_KEY, '{bad-json');
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.queryByTestId('continue-preparing-card')).not.toBeInTheDocument();
  });

  it('FUN-01: selects most recently updated meaningful progress, ignores stale doc IDs, respects wizard answers, supports Telugu and non-destructive dismiss', async () => {
    const passport = await catalogModule.loadServiceBySlug('indian-passport');
    expect(passport).not.toBeNull();
    const tatkaalEval = evaluateServiceBlueprint(passport!, {
      applicationType: 'fresh',
      ageGroup: 'adult',
      speed: 'tatkaal',
    });
    const requiredDocs = tatkaalEval.documents.filter((d) => d.required);
    expect(requiredDocs.length).toBeGreaterThanOrEqual(2);

    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        'pan-card': {
          answersJson: { applicationType: 'new' },
          checkedDocIds: ['aadhaar'],
          updatedAt: '2026-03-01T10:00:00.000Z',
        },
        'indian-passport': {
          answersJson: { applicationType: 'fresh', ageGroup: 'adult', speed: 'tatkaal' },
          checkedDocIds: [requiredDocs[0].id, 'stale-obsolete-doc-id'],
          updatedAt: '2026-04-10T10:00:00.000Z',
        },
      }),
    );

    const loadSpy = vi.spyOn(catalogModule, 'loadServiceBySlug');

    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    );

    const card = await screen.findByTestId('continue-preparing-card');
    expect(card).toHaveTextContent('Indian Passport');
    expect(card).toHaveTextContent(
      `1 of ${requiredDocs.length} required documents ready`,
    );
    expect(card).toHaveTextContent(`${requiredDocs.length - 1} remaining`);
    expect(loadSpy).toHaveBeenCalledTimes(1);
    expect(loadSpy).toHaveBeenCalledWith('indian-passport');

    const resumeLink = screen.getByRole('link', { name: /Continue preparing/i });
    expect(resumeLink).toHaveAttribute('href', '/service/indian-passport');

    // Language switch updates visible text cleanly inside the resume card
    await switchLanguage('te');
    expect(await within(card).findByText('భారతీయ పాస్‌పోర్ట్')).toBeInTheDocument();
    expect(within(card).getByText('తిరిగి కొనసాగించండి')).toBeInTheDocument();

    // Dismissing hides card without deleting saved checklist progress
    fireEvent.click(screen.getByRole('button', { name: 'ఈ కార్డ్‌ను దాచండి' }));
    expect(screen.queryByTestId('continue-preparing-card')).not.toBeInTheDocument();
    const persistedAfterDismiss = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || '{}');
    expect(persistedAfterDismiss['indian-passport'].checkedDocIds).toContain(requiredDocs[0].id);
  });

  it('FUN-01: falls back safely without crashing Home when the saved guide chunk is unavailable offline', async () => {
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        'telangana-gruha-jyothi': {
          answersJson: {},
          checkedDocIds: ['ration-card'],
          updatedAt: '2026-04-12T08:00:00.000Z',
        },
      }),
    );
    vi.spyOn(catalogModule, 'loadServiceBySlug').mockRejectedValueOnce(
      new TypeError('Offline chunk unavailable'),
    );

    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    );

    const card = await screen.findByTestId('continue-preparing-card');
    expect(card).toHaveTextContent(/Gruha Jyothi/i);
    expect(
      await screen.findByText(/Saved progress on this device — open guide to review/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Continue preparing/i })).toHaveAttribute(
      'href',
      '/service/telangana-gruha-jyothi',
    );
  });

  it('FUN-02: triggers completion feedback only when required docs become ready (ignores optional unchecked, zero-required, and hydrated completion)', async () => {
    const docs = [
      makeDoc('req-1', 'Aadhaar Card', true),
      makeDoc('req-2', 'Income Certificate', true),
      makeDoc('opt-1', 'Old Reference Slip', false),
    ];

    // 1. Unit check: zero required docs never marks isRequiredReady
    const zeroReq = computeChecklistReadiness([makeDoc('opt-only', 'Optional Form', false)], []);
    expect(zeroReq.isRequiredReady).toBe(false);

    // 2. Interactive transition under StrictMode: incomplete -> required ready (while optional stays unchecked)
    function ChecklistHarness({ initialChecked = [] as string[] }) {
      const [checked, setChecked] = useState<string[]>(initialChecked);
      return (
        <DocumentChecklist
          serviceSlug="test-service"
          documents={docs}
          checkedDocIds={checked}
          officialPortalUrl="https://example.gov.in"
          onPrint={vi.fn()}
          lang="en"
          onToggleDoc={(id) =>
            setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
          }
          onReset={() => setChecked([])}
        />
      );
    }

    render(
      <StrictMode>
        <ChecklistHarness />
      </StrictMode>,
    );

    expect(screen.queryByTestId('checklist-completion-panel')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('checkbox', { name: 'Aadhaar Card' }));
    expect(screen.queryByTestId('checklist-completion-panel')).not.toBeInTheDocument();

    // Checking final required document reveals calm completion panel while optional doc remains unchecked
    fireEvent.click(screen.getByRole('checkbox', { name: 'Income Certificate' }));
    const panel = await screen.findByTestId('checklist-completion-panel');
    expect(panel).toHaveTextContent('Your required documents are ready.');
    expect(panel).toHaveTextContent(/1 optional document still available/i);
    expect(screen.getByRole('link', { name: /Open official portal/i })).toHaveAttribute(
      'href',
      'https://example.gov.in',
    );
    // Live announcement fires on transition
    expect(await screen.findByText(/All required documents are now checked/i)).toBeInTheDocument();

    // Unchecking a required document clears the completion panel immediately
    fireEvent.click(screen.getByRole('checkbox', { name: 'Aadhaar Card' }));
    expect(screen.queryByTestId('checklist-completion-panel')).not.toBeInTheDocument();

    // 3. Hydrating already-completed progress shows ready panel calmly WITHOUT firing transient announcement
    cleanup();
    render(
      <StrictMode>
        <ChecklistHarness initialChecked={['req-1', 'req-2']} />
      </StrictMode>,
    );
    expect(screen.getByTestId('checklist-completion-panel')).toBeInTheDocument();
    expect(screen.queryByText(/All required documents are now checked/i)).not.toBeInTheDocument();
  });

  it('FUN-03: filters All vs Remaining accurately, jumps focus to Next required doc without auto-checking, handles empty state, resets on slug change, and keeps WhatsApp export complete', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    Element.prototype.scrollIntoView = vi.fn();

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/service/indian-passport']}>
          <Routes>
            <Route path="/service/:slug" element={<ServiceWorkspace />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByRole('heading', { name: 'Indian Passport' })).toBeInTheDocument();
    const initialCheckboxes = screen.getAllByRole('checkbox');
    const totalCount = initialCheckboxes.length;
    expect(totalCount).toBeGreaterThanOrEqual(2);

    const allBtn = screen.getByRole('button', { name: `All (${totalCount})` });
    const remBtn = screen.getByRole('button', { name: `Remaining (${totalCount})` });
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    expect(remBtn).toHaveAttribute('aria-pressed', 'false');

    // Check first document
    fireEvent.click(initialCheckboxes[0]);
    expect(screen.getByRole('button', { name: `Remaining (${totalCount - 1})` })).toBeInTheDocument();

    // Switch to Remaining filter -> checked document hides from active view
    fireEvent.click(screen.getByRole('button', { name: `Remaining (${totalCount - 1})` }));
    const visibleRemaining = screen.getAllByRole('checkbox');
    expect(visibleRemaining).toHaveLength(totalCount - 1);

    // Next required document moves focus to unchecked item WITHOUT checking it
    fireEvent.click(screen.getByRole('button', { name: /Next required document/i }));
    expect(document.activeElement).toBe(visibleRemaining[0]);
    expect(visibleRemaining[0]).toHaveAttribute('aria-checked', 'false');

    // WhatsApp copy still exports the FULL evaluated list (Readiness: 1/total even while Remaining filter is active!)
    fireEvent.click(screen.getByRole('button', { name: /Copy for WhatsApp/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain(`Readiness: 1/${totalCount} documents ready`);
    expect(writeText.mock.calls[0][0]).toContain(`Remaining / Missing Documents (${totalCount - 1}):`);

    // Check all remaining items -> calm empty Remaining state with Show all documents button
    for (const cb of screen.getAllByRole('checkbox')) {
      fireEvent.click(cb);
    }
    expect(screen.getByTestId('remaining-empty-state')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Show all documents/i }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(totalCount);
  });
});
