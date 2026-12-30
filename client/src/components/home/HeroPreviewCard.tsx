import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, CheckCircle2, RotateCcw, WifiOff } from 'lucide-react';
import { TiltCard } from '../ui/TiltCard';

const DEMO_ITEMS = [
  {
    id: 'demo-aadhaar',
    labelEn: 'Aadhaar Card (Present Address)',
    labelTe: 'ఆధార్ కార్డ్ (ప్రస్తుత చిరునామా)',
    tagEn: 'Original + Copy',
    tagTe: 'ఒరిజినల్ + జిరాక్స్',
    tagClass: 'bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]',
  },
  {
    id: 'demo-ssc',
    labelEn: '10th SSC Marks Memo (ECNR)',
    labelTe: '10వ తరగతి SSC మెమో (ECNR)',
    tagEn: 'ECNR Proof',
    tagTe: 'ECNR రుజువు',
    tagClass: 'bg-[var(--brand-sky)] text-[var(--ink-on-tint)]',
  },
  {
    id: 'demo-dob',
    labelEn: 'Date of Birth Proof (Matching Name)',
    labelTe: 'పుట్టిన తేదీ రుజువు (సరిపోలే పేరు)',
    tagEn: 'Check match',
    tagTe: 'సరిపోల్చండి',
    tagClass: 'bg-[var(--brand-pink)] text-[var(--ink-on-tint)]',
  },
  {
    id: 'demo-arn',
    labelEn: 'PSK Appointment Receipt / SMS',
    labelTe: 'PSK అపాయింట్‌మెంట్ రసీదు / SMS',
    tagEn: 'Official Fee ₹1,500',
    tagTe: 'అధికారిక ఫీజు ₹1,500',
    tagClass: 'bg-[var(--brand-accent)] text-[var(--ink-on-accent)]',
  },
];

export function HeroPreviewCard() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [checked, setChecked] = useState<string[]>(['demo-aadhaar', 'demo-ssc']);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const pct = Math.round((checked.length / DEMO_ITEMS.length) * 100);

  return (
    <TiltCard maxTilt={2} className="relative">
      <div className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-lg overflow-hidden">
        {/* Soft Sage Civic Header Bar */}
        <div className="px-4 py-3 bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border-b border-[var(--border-default)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-secondary)] shrink-0" aria-hidden="true" />
            <span className="text-xs font-bold tracking-tight truncate">
              {t('hero.previewHeader')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setChecked(['demo-aadhaar', 'demo-ssc'])}
            title={t('hero.previewReset')}
            aria-label={t('hero.previewReset')}
            className="min-h-[36px] min-w-[36px] rounded-[8px] bg-[var(--bg-surface)]/80 hover:bg-[var(--bg-surface)] border border-[var(--border-strong)] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[var(--text-primary)]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Progress header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--text-secondary)]">
                {t('hero.previewReady', { done: checked.length, total: DEMO_ITEMS.length })}
              </span>
              <span className="tabular-nums px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-default)] font-bold">
                {pct}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
              <div
                className="h-full bg-[var(--brand-secondary)] transition-all duration-200 rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Clickable live demo checkboxes */}
          <div className="space-y-2">
            {DEMO_ITEMS.map((item) => {
              const isDone = checked.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => toggle(item.id)}
                  className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-[var(--bg-subtle)] border-[var(--border-default)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-strong)] hover:bg-[var(--bg-page)]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-[6px] border-2 inline-flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-[var(--brand-secondary)] border-[var(--brand-secondary)] text-white'
                          : 'bg-[var(--bg-surface)] border-[var(--border-emphasis)]'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-sm font-medium truncate ${
                        isDone
                          ? 'line-through text-[var(--text-secondary)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {isTe ? item.labelTe : item.labelEn}
                    </span>
                  </span>
                  <span
                    className={`hidden sm:inline-block shrink-0 px-2 py-0.5 rounded-[6px] border border-[var(--border-default)] text-[11px] font-semibold ${item.tagClass}`}
                  >
                    {isTe ? item.tagTe : item.tagEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Launch Workspace Row */}
          <Link
            to="/service/indian-passport"
            className="w-full min-h-[46px] px-4 rounded-[12px] bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-sm tactile-press flex items-center justify-between text-sm font-bold"
          >
            <span>{t('hero.previewOpenFull')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Calm Internal Metadata Footer */}
          <div className="pt-3 border-t border-[var(--border-default)] flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
              {t('hero.previewSticker')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <WifiOff className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
              {t('hero.previewBadge')}
            </span>
            <span className="px-2 py-0.5 rounded-[6px] bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-default)] font-semibold text-[11px] tabular-nums">
              {t('hero.previewFree')}
            </span>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
