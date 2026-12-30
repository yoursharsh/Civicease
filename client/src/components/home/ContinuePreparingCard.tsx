import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle2, ClipboardList, X } from 'lucide-react';
import { CATALOG_BY_SLUG, loadServiceBySlug } from '../../data/catalog';
import { evaluateServiceBlueprint } from '../../lib/ruleEngine';
import {
  PROGRESS_STORAGE_KEY,
  computeChecklistReadiness,
  dismissResumeCandidate,
  findMostRecentProgressEntry,
  isResumeCandidateDismissed,
  type ChecklistReadiness,
  type ResumeCandidate,
} from '../../lib/progressSummary';

interface ResolvedResumeState {
  status: 'loading' | 'ready' | 'unavailable';
  readiness: ChecklistReadiness | null;
}

function getInitialCandidate(): ResumeCandidate | null {
  const found = findMostRecentProgressEntry(CATALOG_BY_SLUG);
  if (!found || isResumeCandidateDismissed(found)) return null;
  return found;
}

export function ContinuePreparingCard() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const [candidate, setCandidate] = useState<ResumeCandidate | null>(() => getInitialCandidate());
  const [resolved, setResolved] = useState<ResolvedResumeState>({
    status: candidate ? 'loading' : 'unavailable',
    readiness: null,
  });

  // Sync if localStorage progress updates from another tab
  useEffect(() => {
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === PROGRESS_STORAGE_KEY) {
        const next = getInitialCandidate();
        setCandidate(next);
        setResolved({ status: next ? 'loading' : 'unavailable', readiness: null });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Load ONLY the single relevant guide chunk (never eagerly load all 8 categories on Home)
  useEffect(() => {
    if (!candidate) return;
    let cancelled = false;
    void loadServiceBySlug(candidate.slug)
      .then((blueprint) => {
        if (cancelled) return;
        if (!blueprint) {
          setResolved({ status: 'unavailable', readiness: null });
          return;
        }
        const evaluated = evaluateServiceBlueprint(blueprint, candidate.entry.answersJson);
        const readiness = computeChecklistReadiness(
          evaluated.documents,
          candidate.entry.checkedDocIds,
        );
        setResolved({ status: 'ready', readiness });
      })
      .catch(() => {
        if (!cancelled) {
          setResolved({ status: 'unavailable', readiness: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [candidate]);

  if (!candidate) return null;

  const summary = CATALOG_BY_SLUG.get(candidate.slug);
  if (!summary) return null;

  const title = isTe ? summary.titleTe : summary.titleEn;
  const readiness = resolved.status === 'ready' ? resolved.readiness : null;

  const handleDismiss = () => {
    dismissResumeCandidate(candidate);
    setCandidate(null);
  };

  let progressText: string;
  let remainingText: string | null = null;
  if (resolved.status === 'loading') {
    progressText = t('resume.loadingStatus');
  } else if (!readiness) {
    progressText = t('resume.offlineStatus');
  } else if (readiness.isRequiredReady) {
    progressText = t('resume.requiredReadySummary', {
      done: readiness.requiredDone,
      total: readiness.requiredTotal,
    });
    remainingText =
      readiness.optionalRemaining > 0
        ? t('resume.optionalRemaining', { count: readiness.optionalRemaining })
        : t('resume.reviewReadyNote');
  } else if (readiness.hasRequiredDocs) {
    progressText = t('resume.requiredProgress', {
      done: readiness.requiredDone,
      total: readiness.requiredTotal,
    });
    remainingText = t('resume.documentsRemaining', { count: readiness.requiredRemaining });
  } else {
    progressText = t('resume.overallProgress', {
      done: readiness.totalDone,
      total: readiness.totalApplicable,
    });
    remainingText =
      readiness.totalRemaining > 0
        ? t('resume.documentsRemaining', { count: readiness.totalRemaining })
        : null;
  }

  return (
    <section
      aria-labelledby="continue-preparing-heading"
      data-testid="continue-preparing-card"
      className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-8"
    >
      <div className="rounded-[16px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          <span
            className={`w-10 h-10 rounded-[10px] border inline-flex items-center justify-center shrink-0 mt-0.5 ${
              readiness?.isRequiredReady
                ? 'bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--border-strong)]'
                : 'bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border-[var(--border-strong)]'
            }`}
            aria-hidden="true"
          >
            {readiness?.isRequiredReady ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <ClipboardList className="w-5 h-5" />
            )}
          </span>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h2
                id="continue-preparing-heading"
                className="text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]"
              >
                {t('resume.eyebrow')}
              </h2>
              <span className="text-xs text-[var(--text-secondary)]">
                {t('directory.categories.' + summary.category)}
              </span>
            </div>

            <div className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug break-words">
              {title}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[var(--text-secondary)] tabular-nums">
              <span className="font-semibold text-[var(--text-primary)]">{progressText}</span>
              {remainingText && <span>· {remainingText}</span>}
            </div>

            {/* Reserve fixed bar height when candidate exists to prevent layout shift */}
            <div
              role="progressbar"
              aria-label={t('resume.progressLabel', { title })}
              aria-valuenow={readiness ? readiness.progressPct : 0}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2 w-full max-w-md rounded-full bg-[var(--bg-subtle)] overflow-hidden"
            >
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  readiness?.isRequiredReady
                    ? 'bg-[var(--success-text)]'
                    : 'bg-[var(--brand-secondary)]'
                }`}
                style={{ width: `${readiness ? readiness.progressPct : 0}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-stretch md:self-center">
          <Link
            to={`/service/${candidate.slug}`}
            className="flex-1 md:flex-none min-h-[44px] px-4 py-2 rounded-[10px] bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2 text-sm font-bold whitespace-nowrap"
          >
            <span>{t('resume.cta')}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label={t('resume.dismiss')}
            title={t('resume.dismiss')}
            className="min-h-[44px] min-w-[44px] rounded-[10px] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-default)] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
