import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import {
  readLocalProgressMap,
  writeLocalProgressEntry,
  type LocalProgressEntry,
  type ProgressPersistenceStatus,
} from '../lib/progressSummary';

export type { ProgressPersistenceStatus };

// Lightweight external store for persistence status so useEffect can record storage
// outcomes without calling setState synchronously inside an effect body.
const statusBySlug = new Map<string, ProgressPersistenceStatus>();
const statusListeners = new Set<() => void>();

function subscribeStatus(listener: () => void): () => void {
  statusListeners.add(listener);
  return () => statusListeners.delete(listener);
}

function setStoredPersistenceStatus(slug: string, status: ProgressPersistenceStatus): void {
  if (!slug) return;
  if (statusBySlug.get(slug) === status) return;
  statusBySlug.set(slug, status);
  statusListeners.forEach((fn) => fn());
}

function getStoredPersistenceStatus(
  slug: string,
  fallback: ProgressPersistenceStatus,
): ProgressPersistenceStatus {
  if (!slug) return fallback;
  return statusBySlug.get(slug) ?? fallback;
}

function buildInitialState(
  slug: string,
  defaultAnswers: Record<string, string>,
): { entry: LocalProgressEntry; initialStatus: ProgressPersistenceStatus } {
  const { map, available } = readLocalProgressMap();
  if (!available) {
    return {
      entry: {
        answersJson: { ...defaultAnswers },
        checkedDocIds: [],
        updatedAt: new Date(0).toISOString(),
      },
      initialStatus: 'unavailable',
    };
  }
  const existing = slug ? map[slug] : undefined;
  if (existing) {
    return {
      entry: {
        answersJson: { ...defaultAnswers, ...existing.answersJson },
        checkedDocIds: existing.checkedDocIds,
        updatedAt: existing.updatedAt,
      },
      initialStatus: 'saved',
    };
  }
  return {
    entry: {
      answersJson: { ...defaultAnswers },
      checkedDocIds: [],
      updatedAt: new Date(0).toISOString(),
    },
    initialStatus: 'idle',
  };
}

function serializeAnswers(answers: Record<string, string>): string {
  const keys = Object.keys(answers).sort();
  return JSON.stringify(keys.map((k) => [k, answers[k]]));
}

interface ProgressState {
  slug: string;
  defaultsKey: string;
  entry: LocalProgressEntry;
  initialStatus: ProgressPersistenceStatus;
  dirtySeq: number;
}

export function useProgressSync(slug: string, defaultAnswers: Record<string, string>) {
  const defaultsKey = serializeAnswers(defaultAnswers);

  const [state, setState] = useState<ProgressState>(() => {
    const { entry, initialStatus } = buildInitialState(slug, defaultAnswers);
    return { slug, defaultsKey, entry, initialStatus, dirtySeq: 0 };
  });

  // Sync cleanly when navigating to a different slug or when defaultAnswers values genuinely change
  if (state.slug !== slug || state.defaultsKey !== defaultsKey) {
    const { entry, initialStatus } = buildInitialState(slug, defaultAnswers);
    setState({ slug, defaultsKey, entry, initialStatus, dirtySeq: 0 });
  }

  const persistenceStatus = useSyncExternalStore(
    subscribeStatus,
    () =>
      state.dirtySeq === 0
        ? state.initialStatus
        : getStoredPersistenceStatus(state.slug, state.initialStatus),
    () => state.initialStatus,
  );

  // Persist to localStorage exclusively inside an effect (never inside React state updaters)
  useEffect(() => {
    if (!state.slug || state.dirtySeq === 0) return;
    const nextStatus = writeLocalProgressEntry(state.slug, state.entry);
    setStoredPersistenceStatus(state.slug, nextStatus);
  }, [state.slug, state.entry, state.dirtySeq]);

  const setAnswer = useCallback((questionId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      dirtySeq: prev.dirtySeq + 1,
      entry: {
        ...prev.entry,
        answersJson: { ...prev.entry.answersJson, [questionId]: value },
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const toggleDoc = useCallback((docId: string) => {
    setState((prev) => {
      const exists = prev.entry.checkedDocIds.includes(docId);
      const checkedDocIds = exists
        ? prev.entry.checkedDocIds.filter((id) => id !== docId)
        : [...prev.entry.checkedDocIds, docId];
      return {
        ...prev,
        dirtySeq: prev.dirtySeq + 1,
        entry: {
          ...prev.entry,
          checkedDocIds,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const resetChecked = useCallback(() => {
    setState((prev) => ({
      ...prev,
      dirtySeq: prev.dirtySeq + 1,
      entry: {
        ...prev.entry,
        checkedDocIds: [],
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  return {
    answers: state.entry.answersJson,
    checkedDocIds: state.entry.checkedDocIds,
    persistenceStatus,
    setAnswer,
    toggleDoc,
    resetChecked,
  };
}
