import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, RotateCcw, Sparkles, WifiOff } from 'lucide-react';
import { TiltCard } from '../ui/TiltCard';

const DEMO_ITEMS = [
  {
    id: 'demo-aadhaar',
    labelEn: 'Aadhaar Card (Present Address)',
    labelTe: 'ఆధార్ కార్డ్ (ప్రస్తుత చిరునామా)',
    tagEn: 'Original + Copy',
    tagTe: 'ఒరిజినల్ + జిరాక్స్',
    tagBg: 'bg-[var(--brand-primary)]',
  },
  {
    id: 'demo-ssc',
    labelEn: '10th SSC Marks Memo (ECNR)',
    labelTe: '10వ తరగతి SSC మెమో (ECNR)',
    tagEn: 'ECNR Proof',
    tagTe: 'ECNR రుజువు',
    tagBg: 'bg-[var(--brand-sky)]',
  },
  {
    id: 'demo-dob',
    labelEn: 'Date of Birth Proof (Matching Name)',
    labelTe: 'పుట్టిన తేదీ రుజువు (సరిపోలే పేరు)',
    tagEn: 'Trap Check',
    tagTe: 'తప్పుల తనిఖీ',
    tagBg: 'bg-[var(--brand-pink)]',
  },
  {
    id: 'demo-arn',
    labelEn: 'PSK Appointment Receipt / SMS',
    labelTe: 'PSK అపాయింట్‌మెంట్ రసీదు / SMS',
    tagEn: 'Official Fee ₹1,500',
    tagTe: 'అధికారిక ఫీజు ₹1,500',
    tagBg: 'bg-[var(--brand-accent)]',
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
    <TiltCard maxTilt={5.5} className="relative pt-4 pb-6 px-1 sm:px-3">
      {/* Floating top-right tilted pink sticker */}
      <div className="tilt-float hidden sm:inline-flex items-center gap-1.5 absolute -top-1 right-2 z-20 px-3 py-1.5 rounded-[10px] bg-[var(--brand-pink)] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_0px_#111111] rotate-3 text-xs font-bold">
        <Sparkles className="w-3.5 h-3.5" />
        {t('hero.previewSticker')}
      </div>

      {/* Main Browser-framed Readiness Board */}
      <div className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-lg overflow-hidden">
        {/* Mint Top Bar */}
        <div className="px-4 py-3 bg-[var(--brand-accent)] text-[#111111] border-b-2 border-[var(--border-strong)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#ff94d4] border border-[#111111]" />
            <span className="w-3 h-3 rounded-full bg-[#ffd84d] border border-[#111111]" />
            <span className="w-3 h-3 rounded-full bg-white border border-[#111111]" />
          </div>
          <span className="text-xs font-bold tracking-tight truncate">
            {t('hero.previewHeader')}
          </span>
          <button
            type="button"
            onClick={() => setChecked(['demo-aadhaar', 'demo-ssc'])}
            title={t('hero.previewReset')}
            aria-label={t('hero.previewReset')}
            className="w-7 h-7 rounded-[7px] bg-white/80 hover:bg-white border border-[#111111] inline-flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#111111]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Progress header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[var(--text-secondary)]">
                {t('hero.previewReady', { done: checked.length, total: DEMO_ITEMS.length })}
              </span>
              <span className="tabular-nums px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] tactile-border">
                {pct}%
              </span>
            </div>
            <div className="h-3 rounded-full bg-[var(--bg-subtle)] border-2 border-[var(--border-strong)] overflow-hidden">
              <div
                className="h-full bg-[var(--brand-secondary)] transition-all duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Clickable live demo checkboxes */}
          <div className="space-y-2.5">
            {DEMO_ITEMS.map((item) => {
              const isDone = checked.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => toggle(item.id)}
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-[12px] border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer tactile-press ${
                    isDone
                      ? 'bg-[var(--bg-subtle)] border-[var(--border-strong)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--shadow-color)]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-[7px] border-2 border-[#111111] inline-flex items-center justify-center shrink-0 transition-colors ${
                        isDone ? 'bg-[var(--brand-accent)] text-[#111111]' : 'bg-white'
                      }`}
                    >
                      {isDone && <Check className="w-4 h-4 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-sm font-semibold truncate ${
                        isDone ? 'line-through text-[var(--text-secondary)]' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {isTe ? item.labelTe : item.labelEn}
                    </span>
                  </span>
                  <span
                    className={`hidden sm:inline-block shrink-0 px-2 py-0.5 rounded-[6px] border border-[#111111] text-[11px] font-bold text-[#111111] ${item.tagBg}`}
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
            className="w-full min-h-[46px] px-4 rounded-[12px] bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_0px_#111111] tactile-press flex items-center justify-between text-sm font-bold"
          >
            <span>{t('hero.previewOpenFull')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Floating bottom-left Violet pill */}
      <div className="tilt-float hidden sm:inline-flex items-center gap-1.5 absolute bottom-1 left-0 z-20 px-3.5 py-1.5 rounded-full bg-[var(--brand-secondary)] text-white border-2 border-[#111111] shadow-[3px_3px_0px_0px_#111111] text-xs font-bold">
        <WifiOff className="w-3.5 h-3.5" />
        {t('hero.previewBadge')}
      </div>

      {/* Floating bottom-right Yellow badge */}
      <div className="tilt-float hidden sm:flex items-center justify-center absolute -bottom-1 right-0 z-20 px-3.5 py-2 rounded-[14px] bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_0px_#111111] -rotate-6 text-xs font-display font-bold">
        {t('hero.previewFree')}
      </div>
    </TiltCard>
  );
}
