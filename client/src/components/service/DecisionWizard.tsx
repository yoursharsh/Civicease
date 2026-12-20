import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AppLang, DecisionQuestion } from '../../types/service';

interface DecisionWizardProps {
  questions: DecisionQuestion[];
  answers: Record<string, string>;
  lang: AppLang;
  onSelect: (questionId: string, value: string) => void;
}

export function DecisionWizard({ questions, answers, lang, onSelect }: DecisionWizardProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';

  return (
    <section
      aria-labelledby="wizard-heading"
      className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-5 print-flat"
    >
      <div>
        <h2 id="wizard-heading" className="text-xl sm:text-2xl font-bold">
          {t('workspace.step1Title')}
        </h2>
        <p className="text-sm text-[var(--text-secondary)] mt-1 no-print">
          {t('workspace.step1Hint')}
        </p>
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const selected = answers[q.id];
          return (
            <fieldset key={q.id} className="space-y-2.5">
              <legend className="text-sm sm:text-[15px] font-bold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[var(--brand-primary)] text-[#111111] border-[1.5px] border-[#111111] inline-flex items-center justify-center text-xs font-bold shrink-0">
                  {qIdx + 1}
                </span>
                <span>{isTe ? q.questionTe : q.questionEn}</span>
              </legend>

              <div
                className={`grid gap-2.5 ${
                  q.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {q.options.map((opt) => {
                  const isSelected = selected === opt.value;
                  const label = isTe ? opt.labelTe : opt.labelEn;
                  const hint = isTe ? opt.hintTe : opt.hintEn;

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelect(q.id, opt.value)}
                      className={`min-h-[58px] p-3.5 rounded-[12px] text-left transition-all cursor-pointer tactile-press flex items-start justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_0px_var(--shadow-color)]'
                          : 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold leading-snug">{label}</div>
                        {hint && (
                          <div
                            className={`text-xs mt-0.5 leading-snug ${
                              isSelected ? 'text-[#111111]/80' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {hint}
                          </div>
                        )}
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 inline-flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#111111] border-[#111111] text-[#ffd84d]'
                            : 'border-[var(--border-strong)] bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>
    </section>
  );
}
