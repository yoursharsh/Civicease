import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AppLang, ServiceStep } from '../../types/service';

interface StepsListProps {
  steps: ServiceStep[];
  officialPortalUrl: string;
  lang: AppLang;
}

export function StepsList({ steps, officialPortalUrl, lang }: StepsListProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';

  return (
    <section
      aria-labelledby="steps-heading"
      className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-5 print-flat"
    >
      <h2 id="steps-heading" className="text-xl sm:text-2xl font-bold">
        {t('workspace.step4Title')}
      </h2>

      <ol className="space-y-3.5">
        {steps.map((step, index) => (
          <li
            key={`${step.order}-${step.titleEn}`}
            className="flex items-start gap-3.5 p-3.5 rounded-[14px] bg-[var(--bg-page)] tactile-border"
          >
            <span className="w-8 h-8 rounded-full bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] font-display font-bold text-sm inline-flex items-center justify-center shrink-0 tabular-nums">
              {index + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold leading-snug">
                {isTe ? step.titleTe : step.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                {isTe ? step.detailTe : step.detailEn}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <a
          href={officialPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[50px] px-6 py-3 rounded-[12px] bg-[var(--brand-secondary)] text-white tactile-border tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2 font-bold text-sm sm:text-base"
        >
          <span>{t('workspace.portalCta')}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
        <span className="text-xs text-[var(--text-secondary)]">
          {t('workspace.portalNote')} <strong className="text-[var(--text-primary)]">{officialPortalUrl.replace(/^https?:\/\//, '')}</strong>
        </span>
      </div>
    </section>
  );
}
