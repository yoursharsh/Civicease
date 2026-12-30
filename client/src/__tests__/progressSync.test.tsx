import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '../i18n';
import { switchLanguage } from '../i18n';
import {
  useProgressSync,
  type ProgressPersistenceStatus,
} from '../hooks/useProgressSync';
import { ServiceWorkspace } from '../pages/ServiceWorkspace';

const DEFAULT_ANSWERS = { applicationType: 'fresh' };

interface HarnessApi {
  answers: Record<string, string>;
  checkedDocIds: string[];
  persistenceStatus: ProgressPersistenceStatus;
  setAnswer: (questionId: string, value: string) => void;
  toggleDoc: (docId: string) => void;
  resetChecked: () => void;
}

function makeHarness(onRender: (state: HarnessApi) => void) {
  return function Harness({
    slug,
    defaults = DEFAULT_ANSWERS,
  }: {
    slug: string;
    defaults?: Record<string, string>;
  }) {
    const sync = useProgressSync(slug, defaults);
    onRender(sync);
    return null;
  };
}

describe('useProgressSync — FE-03 Reliable Local Persistence', () => {
  beforeEach(async () => {
    localStorage.clear();
    await switchLanguage('en');
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('persists checked, unchecked, answered, and reset states in localStorage across remounts with zero network calls', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    let latest: HarnessApi | null = null;
    const Harness = makeHarness((s) => {
      latest = s;
    });

    const { unmount } = render(<Harness slug="indian-passport" />);
    expect(latest!.persistenceStatus).toBe('idle');

    act(() => {
      latest!.setAnswer('speed', 'tatkaal');
      latest!.toggleDoc('doc-a');
      latest!.toggleDoc('doc-b');
    });
    expect(latest!.checkedDocIds).toEqual(['doc-a', 'doc-b']);
    expect(latest!.persistenceStatus).toBe('saved');

    act(() => {
      latest!.toggleDoc('doc-b');
    });
    expect(latest!.checkedDocIds).toEqual(['doc-a']);
    unmount();

    const remounted = render(<Harness slug="indian-passport" />);
    expect(latest!.checkedDocIds).toEqual(['doc-a']);
    expect(latest!.answers).toEqual({ applicationType: 'fresh', speed: 'tatkaal' });
    expect(latest!.persistenceStatus).toBe('saved');

    act(() => {
      latest!.resetChecked();
    });
    expect(latest!.checkedDocIds).toEqual([]);

    remounted.rerender(<Harness slug="pan-card" />);
    expect(latest!.checkedDocIds).toEqual([]);
    expect(latest!.answers).toEqual(DEFAULT_ANSWERS);

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('recovers cleanly from malformed JSON in localStorage without crashing', () => {
    localStorage.setItem('civicease-progress-v1', '{invalid-json!!!');

    let latest: HarnessApi | null = null;
    const Harness = makeHarness((s) => {
      latest = s;
    });

    render(<Harness slug="indian-passport" />);
    expect(latest!.answers).toEqual(DEFAULT_ANSWERS);
    expect(latest!.checkedDocIds).toEqual([]);

    act(() => {
      latest!.toggleDoc('doc-1');
    });
    expect(latest!.checkedDocIds).toEqual(['doc-1']);
    expect(latest!.persistenceStatus).toBe('saved');
  });

  it('isolates corrupted single-slug entries while preserving valid entries for other services', () => {
    localStorage.setItem(
      'civicease-progress-v1',
      JSON.stringify({
        'indian-passport': {
          answersJson: 'broken-not-object',
          checkedDocIds: 'not-an-array',
        },
        'pan-card': {
          answersJson: { applicationType: 'reprint' },
          checkedDocIds: ['aadhaar-copy'],
          updatedAt: '2026-04-01T00:00:00.000Z',
        },
      }),
    );

    let latest: HarnessApi | null = null;
    const Harness = makeHarness((s) => {
      latest = s;
    });

    const { rerender } = render(<Harness slug="indian-passport" />);
    // Corrupted passport entry resets safely to defaults
    expect(latest!.answers).toEqual(DEFAULT_ANSWERS);
    expect(latest!.checkedDocIds).toEqual([]);

    // Updating passport preserves pan-card's valid stored entry
    act(() => {
      latest!.toggleDoc('passport-photo');
    });
    rerender(<Harness slug="pan-card" />);
    expect(latest!.answers).toEqual({ applicationType: 'reprint' });
    expect(latest!.checkedDocIds).toEqual(['aadhaar-copy']);
  });

  it('keeps in-memory checks working and surfaces memory-only status on QuotaExceededError', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    let latest: HarnessApi | null = null;
    const Harness = makeHarness((s) => {
      latest = s;
    });

    render(<Harness slug="indian-passport" />);
    act(() => {
      latest!.toggleDoc('doc-a');
      latest!.toggleDoc('doc-b');
    });

    expect(latest!.checkedDocIds).toEqual(['doc-a', 'doc-b']);
    expect(latest!.persistenceStatus).toBe('memory-only');
  });

  it('handles SecurityError (unavailable storage) cleanly without throwing', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked by browser privacy settings', 'SecurityError');
    });

    let latest: HarnessApi | null = null;
    const Harness = makeHarness((s) => {
      latest = s;
    });

    render(<Harness slug="indian-passport" />);
    expect(latest!.persistenceStatus).toBe('unavailable');
    expect(latest!.checkedDocIds).toEqual([]);

    act(() => {
      latest!.toggleDoc('doc-x');
    });
    expect(latest!.checkedDocIds).toEqual(['doc-x']);
    expect(latest!.persistenceStatus).toBe('unavailable');
  });

  it('handles rapid toggles under React StrictMode and ignores equivalent new defaultAnswers references', () => {
    let latest: HarnessApi | null = null;
    let renderCount = 0;
    const Harness = makeHarness((s) => {
      latest = s;
      renderCount += 1;
    });

    const { rerender } = render(
      <StrictMode>
        <Harness slug="indian-passport" defaults={{ applicationType: 'fresh' }} />
      </StrictMode>,
    );

    act(() => {
      latest!.toggleDoc('doc-1');
      latest!.toggleDoc('doc-2');
      latest!.toggleDoc('doc-1');
      latest!.setAnswer('speed', 'tatkaal');
    });

    expect(latest!.checkedDocIds).toEqual(['doc-2']);
    expect(latest!.answers).toEqual({ applicationType: 'fresh', speed: 'tatkaal' });

    const beforeRerenderCount = renderCount;
    // Passing a brand-new object reference with identical key/values must NOT reset state or loop
    rerender(
      <StrictMode>
        <Harness slug="indian-passport" defaults={{ applicationType: 'fresh' }} />
      </StrictMode>,
    );
    expect(latest!.checkedDocIds).toEqual(['doc-2']);
    expect(latest!.answers).toEqual({ applicationType: 'fresh', speed: 'tatkaal' });
    expect(renderCount - beforeRerenderCount).toBeLessThanOrEqual(4);
  });

  it('shows a calm bilingual storage notice inside ServiceWorkspace when localStorage write fails', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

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
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    expect(checkboxes[0]).toHaveAttribute('aria-checked', 'true');
    expect(
      await screen.findByText(/Your progress is available in this tab/i),
    ).toBeInTheDocument();
  });
});
