import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { useProgressSync } from '../hooks/useProgressSync';

const DEFAULT_ANSWERS = { applicationType: 'fresh' };

interface HarnessApi {
  answers: Record<string, string>;
  checkedDocIds: string[];
  setAnswer: (questionId: string, value: string) => void;
  toggleDoc: (docId: string) => void;
  resetChecked: () => void;
}

function makeHarness(onRender: (state: HarnessApi) => void) {
  return function Harness({ slug }: { slug: string }) {
    const sync = useProgressSync(slug, DEFAULT_ANSWERS);
    onRender(sync);
    return null;
  };
}

describe('useProgressSync — Local-First Standalone Persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('persists checked, unchecked, answered, and reset states in localStorage across remounts with zero network calls', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    let latest: HarnessApi | null = null;
    const Harness = makeHarness((s) => {
      latest = s;
    });

    const { unmount } = render(<Harness slug="indian-passport" />);

    act(() => {
      latest!.setAnswer('speed', 'tatkaal');
      latest!.toggleDoc('doc-a');
      latest!.toggleDoc('doc-b');
    });
    expect(latest!.checkedDocIds).toEqual(['doc-a', 'doc-b']);

    // Uncheck doc-b and remount (simulating page reload) -> doc-b stays unchecked
    act(() => {
      latest!.toggleDoc('doc-b');
    });
    expect(latest!.checkedDocIds).toEqual(['doc-a']);
    unmount();

    const remounted = render(<Harness slug="indian-passport" />);
    expect(latest!.checkedDocIds).toEqual(['doc-a']);
    expect(latest!.answers).toEqual({ applicationType: 'fresh', speed: 'tatkaal' });

    // Reset clears checks cleanly
    act(() => {
      latest!.resetChecked();
    });
    expect(latest!.checkedDocIds).toEqual([]);

    // Switching to another service slug isolates state cleanly
    remounted.rerender(<Harness slug="pan-card" />);
    expect(latest!.checkedDocIds).toEqual([]);
    expect(latest!.answers).toEqual(DEFAULT_ANSWERS);

    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
