import { useCallback, useEffect, useState } from 'react';

const PROGRESS_STORAGE_KEY = 'civicease-progress-v1';

interface LocalProgressEntry {
  answersJson: Record<string, string>;
  checkedDocIds: string[];
  updatedAt: string;
}

type LocalProgressMap = Record<string, LocalProgressEntry>;

function readLocalMap(): LocalProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as LocalProgressMap;
  } catch {
    return {};
  }
}

function writeLocalMap(map: LocalProgressMap): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

function createInitialEntry(
  slug: string,
  defaultAnswers: Record<string, string>,
): LocalProgressEntry {
  const existing = readLocalMap()[slug];
  if (existing) return existing;
  return {
    answersJson: defaultAnswers,
    checkedDocIds: [],
    updatedAt: new Date(0).toISOString(),
  };
}

export function useProgressSync(slug: string, defaultAnswers: Record<string, string>) {
  const [entry, setEntry] = useState<LocalProgressEntry>(() =>
    createInitialEntry(slug, defaultAnswers),
  );

  // Load saved local state cleanly when navigating between different services
  useEffect(() => {
    setEntry(createInitialEntry(slug, defaultAnswers));
  }, [slug, defaultAnswers]);

  const persist = useCallback(
    (updater: (prev: LocalProgressEntry) => LocalProgressEntry) => {
      setEntry((prev) => {
        const next = updater(prev);
        if (slug) {
          const map = readLocalMap();
          map[slug] = next;
          writeLocalMap(map);
        }
        return next;
      });
    },
    [slug],
  );

  const setAnswer = useCallback(
    (questionId: string, value: string) => {
      persist((prev) => ({
        ...prev,
        answersJson: { ...prev.answersJson, [questionId]: value },
        updatedAt: new Date().toISOString(),
      }));
    },
    [persist],
  );

  const toggleDoc = useCallback(
    (docId: string) => {
      persist((prev) => {
        const exists = prev.checkedDocIds.includes(docId);
        const nextChecked = exists
          ? prev.checkedDocIds.filter((id) => id !== docId)
          : [...prev.checkedDocIds, docId];
        return {
          ...prev,
          checkedDocIds: nextChecked,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [persist],
  );

  const resetChecked = useCallback(() => {
    persist((prev) => ({
      ...prev,
      checkedDocIds: [],
      updatedAt: new Date().toISOString(),
    }));
  }, [persist]);

  return {
    answers: entry.answersJson,
    checkedDocIds: entry.checkedDocIds,
    setAnswer,
    toggleDoc,
    resetChecked,
  };
}
