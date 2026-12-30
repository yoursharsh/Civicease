import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertOctagon, Check, CheckCircle2, Info, Scale, Share2 } from 'lucide-react';
import { evaluateBrokerQuote, formatFeeAuditForWhatsApp } from '../../lib/brokerAudit';
import type { AppLang } from '../../types/service';
import { TactileButton } from '../ui/TactileButton';

interface BrokerFeeCheckerProps {
  serviceTitle: string;
  officialFeeInr: number;
  officialPortalUrl: string;
  lang: AppLang;
}

const PRESET_QUOTES = [250, 500, 1000, 2000] as const;

export function BrokerFeeChecker({
  serviceTitle,
  officialFeeInr,
  officialPortalUrl,
  lang,
}: BrokerFeeCheckerProps) {
  const { t } = useTranslation();
  const [quoteInput, setQuoteInput] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const parsedQuote = useMemo(() => {
    const digitsOnly = quoteInput.replace(/[^\d]/g, '');
    if (!digitsOnly) return null;
    const num = Number.parseInt(digitsOnly, 10);
    return Number.isFinite(num) && num >= 0 ? num : null;
  }, [quoteInput]);

  const audit = useMemo(
    () => (parsedQuote !== null ? evaluateBrokerQuote(officialFeeInr, parsedQuote) : null),
    [officialFeeInr, parsedQuote],
  );

  const handleCopy = async () => {
    if (!audit) return;
    const text = formatFeeAuditForWhatsApp({
      serviceTitle,
      audit,
      officialPortalUrl,
      lang,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      aria-labelledby="broker-audit-heading"
      className="no-print rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
            <Scale className="w-3.5 h-3.5" />
            {t('brokerAudit.eyebrow')}
          </span>
          <h2 id="broker-audit-heading" className="text-lg font-bold leading-snug mt-0.5">
            {t('brokerAudit.title')}
          </h2>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] tactile-border text-xs font-bold tabular-nums shrink-0">
          {officialFeeInr === 0
            ? t('directory.freeFee')
            : `₹${officialFeeInr.toLocaleString('en-IN')}`}
        </span>
      </div>

      {/* Numeric Input */}
      <div className="space-y-2">
        <label htmlFor="broker-quote-input" className="block text-xs font-bold">
          {t('brokerAudit.inputLabel')}
        </label>
        <div className="tactile-focus-border flex items-center rounded-[12px] bg-[var(--bg-page)] tactile-border px-3.5 min-h-[48px]">
          <span className="text-base font-bold text-[var(--text-secondary)] mr-2 select-none">₹</span>
          <input
            id="broker-quote-input"
            type="text"
            inputMode="numeric"
            placeholder={t('brokerAudit.inputPlaceholder')}
            value={quoteInput}
            onChange={(e) => setQuoteInput(e.target.value.replace(/[^\d]/g, '').slice(0, 6))}
            className="w-full min-h-[44px] bg-transparent text-[var(--text-primary)] font-bold tabular-nums text-base focus:outline-none"
          />
          {quoteInput && (
            <button
              type="button"
              onClick={() => setQuoteInput('')}
              className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-2 min-h-[36px] cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* 1-Tap Mobile Quote Preset Chips */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {PRESET_QUOTES.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setQuoteInput(String(amt))}
              className={`min-h-[38px] px-3 rounded-[9px] text-xs font-semibold tabular-nums cursor-pointer tactile-press ${
                parsedQuote === amt
                  ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-page)]'
              }`}
            >
              ₹{amt.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
      </div>

      {/* Live Comparison Verdict */}
      {audit && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 rounded-[14px] border space-y-3 ${
            audit.kind === 'FAIR'
              ? 'bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--border-strong)]'
              : audit.kind === 'MINOR_MARGIN'
                ? 'bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border-[var(--border-strong)]'
                : 'bg-[var(--status-danger-bg)] text-[var(--text-primary)] border-[var(--status-danger)]/50'
          }`}
        >
          {/* Verdict Header */}
          <div className="flex items-center gap-2 font-bold text-sm">
            {audit.kind === 'FAIR' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : audit.kind === 'MINOR_MARGIN' ? (
              <Info className="w-4 h-4 shrink-0" />
            ) : (
              <AlertOctagon className="w-4 h-4 shrink-0 text-[var(--status-danger)]" />
            )}
            <span>{t(`brokerAudit.verdicts.${audit.kind}`)}</span>
          </div>

          {/* Detail Copy */}
          <p className="text-xs leading-relaxed">
            {audit.kind === 'FREE_UNNECESSARY'
              ? t('brokerAudit.freeAlertBody', {
                  quote: audit.brokerQuoteInr.toLocaleString('en-IN'),
                })
              : audit.kind === 'FAIR'
                ? t('brokerAudit.fairBody')
                : audit.kind === 'MINOR_MARGIN'
                  ? t('brokerAudit.minorBody', {
                      extra: audit.extraInr.toLocaleString('en-IN'),
                    })
                  : t('brokerAudit.overchargeBody', {
                      extra: audit.extraInr.toLocaleString('en-IN'),
                      percent: audit.extraPercent ?? 0,
                    })}
          </p>

          {/* Visual Stacked Comparison Bar */}
          {(audit.kind === 'OVERCHARGE' || audit.kind === 'FREE_UNNECESSARY') && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold tabular-nums">
                <span>
                  {t('brokerAudit.officialLabel')}: ₹{audit.officialFeeInr.toLocaleString('en-IN')}
                </span>
                <span className="text-[var(--status-danger)]">
                  {t('brokerAudit.markupLabel')}: +₹{audit.extraInr.toLocaleString('en-IN')}
                  {audit.extraPercent !== null ? ` (${audit.extraPercent}%)` : ''}
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] flex">
                {audit.officialBarPct > 0 && (
                  <div
                    className="h-full bg-[var(--brand-secondary)]"
                    style={{ width: `${audit.officialBarPct}%` }}
                  />
                )}
                <div
                  className="h-full bg-[var(--status-danger)]"
                  style={{ width: `${audit.markupBarPct}%` }}
                />
              </div>
            </div>
          )}

          {/* 1-Click Share Fee Proof for WhatsApp */}
          <TactileButton
            variant="surface"
            size="sm"
            onClick={() => void handleCopy()}
            className="w-full"
          >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            <span>
              {copied ? t('workspace.copiedWhatsapp') : t('brokerAudit.copyWhatsapp')}
            </span>
          </TactileButton>
        </div>
      )}
    </section>
  );
}
