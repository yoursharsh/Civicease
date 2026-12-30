import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowDown,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileCheck2,
  Info,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { ProgressPersistenceStatus } from '../../hooks/useProgressSync';
import { computeChecklistReadiness } from '../../lib/progressSummary';
import type { AppLang, ServiceDocument } from '../../types/service';

type ChecklistFilter = 'all' | 'remaining';

interface DocumentChecklistProps {
  serviceSlug?: string;
  documents: ServiceDocument[];
  checkedDocIds: string[];
  persistenceStatus?: ProgressPersistenceStatus;
  officialPortalUrl?: string;
  onPrint?: () => void;
  lang: AppLang;
  onToggleDoc: (docId: string) => void;
  onReset: () => void;
}

export function DocumentChecklist({
  serviceSlug = '',
  documents,
  checkedDocIds,
  persistenceStatus,
  officialPortalUrl,
  onPrint,
  lang,
  onToggleDoc,
  onReset,
}: DocumentChecklistProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';

  const [prevSlug, setPrevSlug] = useState(serviceSlug);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<ChecklistFilter>('all');

  if (prevSlug !== serviceSlug) {
    setPrevSlug(serviceSlug);
    setExpandedIds([]);
    setFilter('all');
  }

  const checkedSet = new Set(checkedDocIds);
  const readiness = computeChecklistReadiness(documents, checkedDocIds);
  const {
    requiredTotal,
    requiredDone,
    optionalRemaining,
    totalApplicable,
    totalDone,
    totalRemaining,
    hasRequiredDocs,
    isRequiredReady,
    progressPct,
    nextRequiredUnchecked,
    nextUnchecked,
  } = readiness;

  // Track completion transitions cleanly so hydration, saved restoration, language/theme switch,
  // and StrictMode remounts do NOT re-fire transient completion announcements.
  const readyTrackRef = useRef<{ slug: string; wasReady: boolean }>({
    slug: serviceSlug,
    wasReady: isRequiredReady,
  });
  const [announcement, setAnnouncement] = useState<{ slug: string; text: string }>({
    slug: serviceSlug,
    text: '',
  });
  const [justCompleted, setJustCompleted] = useState(false);

  const checkboxRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const showAllBtnRef = useRef<HTMLButtonElement | null>(null);
  const checklistHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const prev = readyTrackRef.current;
    if (prev.slug !== serviceSlug) {
      readyTrackRef.current = { slug: serviceSlug, wasReady: isRequiredReady };
      return;
    }

    if (!prev.wasReady && isRequiredReady) {
      readyTrackRef.current = { slug: serviceSlug, wasReady: true };
      const timerId = window.setTimeout(() => {
        setAnnouncement({ slug: serviceSlug, text: t('workspace.completionAnnouncement') });
        setJustCompleted(true);
      }, 0);
      const settleId = window.setTimeout(() => {
        setJustCompleted(false);
      }, 1200);
      return () => {
        window.clearTimeout(timerId);
        window.clearTimeout(settleId);
      };
    }

    if (prev.wasReady && !isRequiredReady) {
      readyTrackRef.current = { slug: serviceSlug, wasReady: false };
      const clearId = window.setTimeout(() => {
        setAnnouncement({ slug: serviceSlug, text: '' });
        setJustCompleted(false);
      }, 0);
      return () => window.clearTimeout(clearId);
    }
  }, [serviceSlug, isRequiredReady, t]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const visibleDocuments =
    filter === 'remaining' ? documents.filter((doc) => !checkedSet.has(doc.id)) : documents;
  const hiddenCheckedForPrint =
    filter === 'remaining' ? documents.filter((doc) => checkedSet.has(doc.id)) : [];

  const focusDocumentCheckbox = (docId: string) => {
    const scrollBehavior: ScrollBehavior = window.matchMedia?.('(prefers-reduced-motion: reduce)')
      .matches
      ? 'auto'
      : 'smooth';
    const targetBtn = checkboxRefs.current[docId];
    if (targetBtn) {
      targetBtn.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
      targetBtn.focus({ preventScroll: true });
    }
  };

  const handleJumpToNext = () => {
    if (!nextUnchecked) return;
    const targetId = nextUnchecked.id;
    focusDocumentCheckbox(targetId);
  };

  const handleCheckboxToggle = (docId: string) => {
    const willBeChecked = !checkedSet.has(docId);

    // Preserve predictable keyboard focus when checking an item removes it from the Remaining view
    if (filter === 'remaining' && willBeChecked) {
      const currentIdx = visibleDocuments.findIndex((d) => d.id === docId);
      const remainingAfter = visibleDocuments.filter((d) => d.id !== docId);
      const fallbackDoc = remainingAfter[currentIdx] ?? remainingAfter[currentIdx - 1] ?? null;

      onToggleDoc(docId);
      window.requestAnimationFrame(() => {
        if (fallbackDoc && checkboxRefs.current[fallbackDoc.id]) {
          checkboxRefs.current[fallbackDoc.id]?.focus();
        } else {
          showAllBtnRef.current?.focus();
        }
      });
      return;
    }

    onToggleDoc(docId);
  };

  const handleShowAllFromEmpty = () => {
    setFilter('all');
    window.requestAnimationFrame(() => {
      checklistHeadingRef.current?.focus();
    });
  };

  const progressSummaryText = isRequiredReady
    ? optionalRemaining > 0
      ? t('workspace.requiredReadyWithOptional', {
          done: requiredDone,
          total: requiredTotal,
          optional: optionalRemaining,
        })
      : t('workspace.allReady')
    : hasRequiredDocs
      ? t('workspace.requiredProgress', { done: requiredDone, total: requiredTotal })
      : t('workspace.readyProgress', { done: totalDone, total: totalApplicable });

  const badgeCountText = hasRequiredDocs
    ? `${requiredDone} / ${requiredTotal} (${progressPct}%)`
    : `${totalDone} / ${totalApplicable} (${progressPct}%)`;

  return (
    <section
      aria-labelledby="checklist-heading"
      className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-5 sm:p-6 space-y-5 print-flat"
    >
      {/* Polite screen-reader live region for completion state transitions */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement.slug === serviceSlug ? announcement.text : ''}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="checklist-heading"
            ref={checklistHeadingRef}
            tabIndex={-1}
            className="text-xl sm:text-2xl font-bold focus:outline-none"
          >
            {t('workspace.step2Title')}
          </h2>
          <p className="text-sm font-medium mt-1 tabular-nums text-[var(--text-secondary)]">
            {progressSummaryText}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold tabular-nums border border-[var(--border-strong)] ${
              isRequiredReady
                ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                : 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)]'
            }`}
          >
            {badgeCountText}
          </span>
          {totalDone > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="min-h-[44px] px-3 rounded-[10px] bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--bg-page)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t('workspace.resetChecklist')}
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div
        role="progressbar"
        aria-label={t('workspace.step2Title')}
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden no-print"
      >
        <div
          className={`h-full transition-all duration-200 rounded-full ${
            isRequiredReady ? 'bg-[var(--success-text)]' : 'bg-[var(--brand-secondary)]'
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Compact Remaining Filter & Next Unchecked Action Bar (wraps cleanly at 320px/360px) */}
      {totalApplicable > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 no-print">
          <div
            role="group"
            aria-label={t('workspace.filterLabel')}
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`min-h-[40px] px-3.5 rounded-[10px] text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                filter === 'all'
                  ? 'bg-[var(--brand-secondary)] text-white border border-transparent'
                  : 'bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {t('workspace.filterAll', { count: totalApplicable })}
            </button>

            <button
              type="button"
              aria-pressed={filter === 'remaining'}
              onClick={() => setFilter('remaining')}
              className={`min-h-[40px] px-3.5 rounded-[10px] text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                filter === 'remaining'
                  ? 'bg-[var(--brand-secondary)] text-white border border-transparent'
                  : 'bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {t('workspace.filterRemaining', { count: totalRemaining })}
            </button>
          </div>

          {nextUnchecked && (
            <button
              type="button"
              onClick={handleJumpToNext}
              className="min-h-[40px] px-3.5 rounded-[10px] bg-[var(--bg-subtle)] hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] text-[var(--text-primary)] border border-[var(--border-strong)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>
                {nextRequiredUnchecked
                  ? t('workspace.nextRequiredDoc')
                  : t('workspace.nextOptionalDoc')}
              </span>
              <ArrowDown className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>
      )}

      {/* FUN-02: Calm Inline Completion Panel (only when applicable required documents are all checked) */}
      {isRequiredReady && (
        <div
          data-testid="checklist-completion-panel"
          className={`rounded-[14px] p-4 border border-[var(--border-strong)] bg-[var(--success-bg)] text-[var(--success-text)] space-y-3 transition-colors duration-200 no-print ${
            justCompleted ? 'ring-2 ring-[var(--focus-ring)]/40' : ''
          }`}
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 min-w-0">
              <p className="text-sm sm:text-base font-bold leading-snug">
                {t('workspace.completionTitle')}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed">
                {optionalRemaining > 0
                  ? t('workspace.completionBodyWithOptional', { count: optionalRemaining })
                  : t('workspace.completionBody')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {onPrint && (
              <button
                type="button"
                onClick={onPrint}
                className="min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>{t('workspace.printChecklist')}</span>
              </button>
            )}
            {officialPortalUrl && (
              <a
                href={officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-[10px] bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>{t('workspace.portalCta')}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>
        </div>
      )}

      {(persistenceStatus === 'memory-only' || persistenceStatus === 'unavailable') && (
        <div
          role="status"
          className="px-3.5 py-2.5 rounded-[12px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)] text-xs sm:text-sm font-medium flex items-start gap-2 no-print"
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t('workspace.storageMemoryOnly')}</span>
        </div>
      )}

      {/* Document Items or Empty Remaining State */}
      {visibleDocuments.length === 0 && filter === 'remaining' ? (
        <div
          data-testid="remaining-empty-state"
          className="p-5 rounded-[14px] bg-[var(--bg-page)] border border-[var(--border-default)] text-center space-y-3 no-print"
        >
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {t('workspace.remainingEmptyTitle')}
          </p>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {t('workspace.remainingEmptyBody')}
          </p>
          <button
            ref={showAllBtnRef}
            type="button"
            onClick={handleShowAllFromEmpty}
            className="min-h-[44px] px-4 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)] text-sm font-semibold cursor-pointer transition-colors"
          >
            {t('workspace.showAllDocs')}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleDocuments.map((doc) => {
            const isChecked = checkedSet.has(doc.id);
            const isExpanded = expandedIds.includes(doc.id);
            const name = isTe ? doc.nameTe : doc.nameEn;
            const attestation = isTe ? doc.attestationTe : doc.attestationEn;
            const alternatives = isTe ? doc.alternativesTe : doc.alternativesEn;
            const tip = isTe ? doc.tipTe : doc.tipEn;

            return (
              <div
                key={doc.id}
                className={`scroll-mt-24 rounded-[14px] border transition-colors print-flat ${
                  isChecked
                    ? 'bg-[var(--bg-subtle)] border-[var(--border-default)]'
                    : 'bg-[var(--bg-page)] border-[var(--border-strong)] tactile-shadow-sm'
                }`}
              >
                <div className="p-3.5 sm:p-4 flex items-start gap-3">
                  <button
                    ref={(el) => {
                      checkboxRefs.current[doc.id] = el;
                    }}
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={name}
                    onClick={() => handleCheckboxToggle(doc.id)}
                    className="min-h-[44px] min-w-[44px] -m-1.5 p-1.5 inline-flex items-center justify-center shrink-0 cursor-pointer scroll-mt-28"
                  >
                    <span
                      className={`w-6 h-6 rounded-[7px] border-2 inline-flex items-center justify-center transition-colors ${
                        isChecked
                          ? 'bg-[var(--brand-secondary)] border-[var(--brand-secondary)] text-white'
                          : 'bg-[var(--bg-surface)] border-[var(--border-emphasis)] text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCheckboxToggle(doc.id)}
                        className={`text-left text-sm sm:text-base font-bold cursor-pointer ${
                          isChecked
                            ? 'line-through text-[var(--text-secondary)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {name}
                      </button>
                      {!doc.required && (
                        <span className="px-2 py-0.5 rounded-[6px] text-[11px] font-semibold border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                          {t('workspace.optionalBadge')}
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-[6px] text-[11px] font-semibold border border-[var(--border-default)] ${
                          doc.originalsNeeded
                            ? 'bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]'
                            : 'bg-[var(--brand-sky)] text-[var(--ink-on-tint)]'
                        }`}
                      >
                        {doc.originalsNeeded
                          ? t('workspace.originalsBadge')
                          : t('workspace.copyOnlyBadge')}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                      {attestation}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleExpand(doc.id)}
                      aria-expanded={isExpanded}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer no-print min-h-[36px]"
                    >
                      {isExpanded ? (
                        <>
                          {t('workspace.hideTips')} <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          {t('workspace.showTips')} <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-3 border-t border-[var(--border-default)] space-y-2.5 text-xs sm:text-sm">
                    {alternatives.length > 0 && (
                      <div>
                        <span className="font-bold text-[var(--text-primary)]">
                          {t('workspace.alternativesLabel')}:
                        </span>
                        <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[var(--text-secondary)]">
                          {alternatives.map((alt) => (
                            <li key={alt}>{alt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-default)] flex items-start gap-2">
                      <FileCheck2 className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">{t('workspace.proTipLabel')}: </span>
                        <span className="text-[var(--text-secondary)]">{tip}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Ensure full evaluated checklist always prints even when visual Remaining filter is active */}
      {hiddenCheckedForPrint.length > 0 && (
        <div hidden className="print-only space-y-2 pt-2">
          {hiddenCheckedForPrint.map((doc) => (
            <div key={`print-${doc.id}`} className="p-2.5 rounded-[10px] print-flat text-xs">
              <strong>[✓] {isTe ? doc.nameTe : doc.nameEn}</strong> —{' '}
              {isTe ? doc.attestationTe : doc.attestationEn}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
