import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, ChevronUp, FileCheck2, RotateCcw } from 'lucide-react';
import type { AppLang, ServiceDocument } from '../../types/service';

interface DocumentChecklistProps {
  documents: ServiceDocument[];
  checkedDocIds: string[];
  lang: AppLang;
  onToggleDoc: (docId: string) => void;
  onReset: () => void;
}

export function DocumentChecklist({
  documents,
  checkedDocIds,
  lang,
  onToggleDoc,
  onReset,
}: DocumentChecklistProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const checkedSet = new Set(checkedDocIds);
  const doneCount = documents.filter((d) => checkedSet.has(d.id)).length;
  const total = documents.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const allReady = total > 0 && doneCount === total;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      aria-labelledby="checklist-heading"
      className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-5 print-flat"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="checklist-heading" className="text-xl sm:text-2xl font-bold">
            {t('workspace.step2Title')}
          </h2>
          <p className="text-sm font-semibold mt-1 tabular-nums text-[var(--text-secondary)]">
            {allReady
              ? t('workspace.allReady')
              : t('workspace.readyProgress', { done: doneCount, total })}
          </p>
        </div>

        <div className="flex items-center gap-2 no-print">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold tabular-nums border-2 border-[#111111] ${
              allReady
                ? 'bg-[var(--brand-accent)] text-[#111111]'
                : 'bg-[var(--brand-primary)] text-[#111111]'
            }`}
          >
            {doneCount} / {total} ({pct}%)
          </span>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="min-h-[44px] px-3 rounded-[10px] bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--bg-page)]"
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
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-3.5 rounded-full bg-[var(--bg-subtle)] tactile-border overflow-hidden no-print"
      >
        <div
          className={`h-full transition-all duration-300 ${
            allReady ? 'bg-[var(--brand-accent)]' : 'bg-[var(--brand-secondary)]'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Document Items */}
      <div className="space-y-3">
        {documents.map((doc) => {
          const isChecked = checkedSet.has(doc.id);
          const isExpanded = expandedIds.includes(doc.id);
          const name = isTe ? doc.nameTe : doc.nameEn;
          const attestation = isTe ? doc.attestationTe : doc.attestationEn;
          const alternatives = isTe ? doc.alternativesTe : doc.alternativesEn;
          const tip = isTe ? doc.tipTe : doc.tipEn;

          return (
            <div
              key={doc.id}
              className={`rounded-[14px] border-2 transition-colors print-flat ${
                isChecked
                  ? 'bg-[var(--bg-subtle)] border-[var(--border-strong)]'
                  : 'bg-[var(--bg-page)] border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--shadow-color)]'
              }`}
            >
              <div className="p-3.5 sm:p-4 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={name}
                  onClick={() => onToggleDoc(doc.id)}
                  className="min-h-[44px] min-w-[44px] -m-1.5 p-1.5 inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <span
                    className={`w-7 h-7 rounded-[8px] border-2 border-[#111111] inline-flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-[var(--brand-accent)] text-[#111111]'
                        : 'bg-white text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleDoc(doc.id)}
                      className={`text-left text-sm sm:text-base font-bold cursor-pointer ${
                        isChecked
                          ? 'line-through text-[var(--text-secondary)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {name}
                    </button>
                    <span
                      className={`px-2 py-0.5 rounded-[6px] text-[11px] font-bold border border-[#111111] text-[#111111] ${
                        doc.originalsNeeded ? 'bg-[var(--brand-primary)]' : 'bg-[var(--brand-sky)]'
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
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-secondary)] hover:underline cursor-pointer no-print min-h-[36px]"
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
                <div className="px-4 pb-4 pt-3 border-t-2 border-dashed border-[var(--border-strong)]/40 space-y-2.5 text-xs sm:text-sm">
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
                  <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] tactile-border flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-[var(--brand-secondary)] shrink-0 mt-0.5" />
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
    </section>
  );
}
