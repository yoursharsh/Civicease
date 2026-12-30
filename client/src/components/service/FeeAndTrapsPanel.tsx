import { AlertTriangle, BadgeIndianRupee, CalendarCheck2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AppLang, FeeTier, RejectionTrap } from '../../types/service';

interface FeeAndTrapsPanelProps {
  fees: FeeTier[];
  totalOfficialFee: number;
  traps: RejectionTrap[];
  lastVerifiedAt: string;
  lang: AppLang;
}

export function FeeAndTrapsPanel({
  fees,
  totalOfficialFee,
  traps,
  lastVerifiedAt,
  lang,
}: FeeAndTrapsPanelProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';
  const verifiedDate = new Date(lastVerifiedAt).toLocaleDateString(isTe ? 'te-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="space-y-5">
      {/* Official Fee Transparency Card */}
      <section
        aria-labelledby="fee-heading"
        className="rounded-[18px] bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-md p-5 space-y-4 print-flat"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
              <BadgeIndianRupee className="w-4 h-4" />
              {t('workspace.step3FeeTitle')}
            </span>
            <h2
              id="fee-heading"
              className="text-3xl sm:text-4xl font-display font-bold tabular-nums mt-1"
            >
              {totalOfficialFee === 0
                ? t('directory.freeFee')
                : `₹${totalOfficialFee.toLocaleString('en-IN')}`}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[#1f2924] border border-[#1f2924]/15 text-[11px] font-semibold shrink-0">
            <CalendarCheck2 className="w-3.5 h-3.5" />
            {verifiedDate}
          </span>
        </div>

        <div className="space-y-2.5">
          {fees.map((tier) => (
            <div
              key={tier.id}
              className="p-3.5 rounded-[12px] bg-white/92 text-[#1f2924] border border-[#1f2924]/15 space-y-1"
            >
              <div className="flex items-center justify-between gap-2 text-sm font-bold">
                <span>{isTe ? tier.labelTe : tier.labelEn}</span>
                <span className="tabular-nums shrink-0">
                  ₹{tier.amountInr.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-xs text-[#3b4742]">
                {isTe ? tier.breakdownTe : tier.breakdownEn}
              </p>
              {(tier.noteEn || tier.noteTe) && (
                <p className="text-[11px] font-medium text-[#3b4742] pt-1 border-t border-[#1f2924]/12">
                  {isTe ? tier.noteTe : tier.noteEn}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="text-[11px] font-medium text-[var(--ink-on-primary)]/85 leading-relaxed">
          {t('workspace.feeDisclaimer')}
        </p>
      </section>

      {/* Rejection Traps Callout Card */}
      <section
        aria-labelledby="traps-heading"
        className="rounded-[18px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-strong)] tactile-shadow-sm p-5 space-y-4 print-flat"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-[9px] bg-[var(--status-danger)] text-white inline-flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </span>
          <h2 id="traps-heading" className="text-lg font-bold leading-snug">
            {t('workspace.step3TrapTitle')}
          </h2>
        </div>

        <div className="space-y-3">
          {traps.map((trap) => (
            <article
              key={trap.id}
              className="p-3.5 rounded-[12px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] space-y-1.5"
            >
              <h3 className="text-sm font-bold leading-snug">
                {isTe ? trap.titleTe : trap.titleEn}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--status-danger)]">{t('workspace.trapWhy')}: </strong>
                {isTe ? trap.whyTe : trap.whyEn}
              </p>
              <p className="text-xs text-[var(--text-primary)]">
                <strong className="text-[var(--accent-text)]">{t('workspace.trapFix')}: </strong>
                {isTe ? trap.fixTe : trap.fixEn}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
