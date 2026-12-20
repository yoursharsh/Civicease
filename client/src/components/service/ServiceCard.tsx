import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Car,
  Clock,
  CreditCard,
  FileBadge2,
  Fingerprint,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home as HomeIcon,
  IdCard,
  ShieldCheck,
  ShoppingBasket,
  Star,
  Truck,
  Vote,
} from 'lucide-react';
import type {
  CatalogCategoryId,
  CatalogIconKey,
  CatalogServiceSummary,
} from '../../data/catalog/types';
import { TiltCard } from '../ui/TiltCard';

const ICON_MAP: Record<CatalogIconKey, typeof IdCard> = {
  passport: IdCard,
  'credit-card': CreditCard,
  fingerprint: Fingerprint,
  vote: Vote,
  shield: ShieldCheck,
  'file-badge': FileBadge2,
  'badge-check': BadgeCheck,
  home: HomeIcon,
  baby: Baby,
  'heart-handshake': HeartHandshake,
  'shopping-basket': ShoppingBasket,
  'graduation-cap': GraduationCap,
  car: Car,
  truck: Truck,
  'heart-pulse': HeartPulse,
};

const CATEGORY_ACCENTS: Record<CatalogCategoryId, { headerBg: string; headerText: string }> = {
  identity: { headerBg: 'bg-[var(--brand-primary)]', headerText: 'text-[#111111]' },
  meeseva: { headerBg: 'bg-[var(--brand-accent)]', headerText: 'text-[#111111]' },
  'ts-welfare': { headerBg: 'bg-[var(--brand-pink)]', headerText: 'text-[#111111]' },
  'central-welfare': { headerBg: 'bg-[var(--brand-sky)]', headerText: 'text-[#111111]' },
  students: { headerBg: 'bg-[var(--brand-secondary)]', headerText: 'text-white' },
  transport: { headerBg: 'bg-[var(--brand-sky)]', headerText: 'text-[#111111]' },
  health: { headerBg: 'bg-[var(--brand-accent)]', headerText: 'text-[#111111]' },
  'utilities-msme': { headerBg: 'bg-[var(--brand-primary)]', headerText: 'text-[#111111]' },
};

interface ServiceCardProps {
  service: CatalogServiceSummary;
  pinned: boolean;
  onTogglePin: (slug: string) => void;
}

export function ServiceCard({ service, pinned, onTogglePin }: ServiceCardProps) {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const accent = CATEGORY_ACCENTS[service.category];
  const Icon = ICON_MAP[service.icon];
  const title = isTe ? service.titleTe : service.titleEn;
  const fullFeeTooltip = `${t('directory.officialFee')}: ${service.officialFeeLabel}`;

  return (
    <TiltCard maxTilt={3.5} className="h-full">
      <div className="h-full flex flex-col rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md tactile-press-md overflow-hidden group relative">
        {/* Colored Neo-Brutalist Header Strip */}
        <div
          className={`${accent.headerBg} ${accent.headerText} px-5 py-3.5 border-b-2 border-[var(--border-strong)] flex items-center justify-between gap-2`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <span className="w-9 h-9 rounded-[10px] bg-white text-[#111111] border-2 border-[#111111] inline-flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider truncate">
              {t(`directory.categories.${service.category}`)}
            </span>
          </span>

          <div className="inline-flex items-center gap-1.5 shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-white text-[#111111] border-[1.5px] border-[#111111] text-[10px] font-bold uppercase">
              {t(`directory.jurisdictions.${service.jurisdiction}`)}
            </span>
            <button
              type="button"
              aria-pressed={pinned}
              aria-label={
                pinned
                  ? t('directory.unpinService', { title })
                  : t('directory.pinService', { title })
              }
              onClick={() => onTogglePin(service.slug)}
              className={`min-h-[38px] min-w-[38px] rounded-[9px] border-[1.5px] border-[#111111] inline-flex items-center justify-center cursor-pointer transition-colors ${
                pinned
                  ? 'bg-[#111111] text-[#ffd84d]'
                  : 'bg-white text-[#111111] hover:bg-[#ffd84d]'
              }`}
            >
              <Star className={`w-4 h-4 ${pinned ? 'fill-[#ffd84d]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Card Body Link */}
        <Link
          to={`/service/${service.slug}`}
          className="p-5 flex-1 flex flex-col justify-between gap-5"
        >
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--brand-secondary)] transition-colors">
              {title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isTe ? service.taglineTe : service.taglineEn}
            </p>
          </div>

          <div className="space-y-3.5 pt-3 border-t-2 border-dashed border-[var(--border-strong)]/25">
            <div className="flex items-center justify-between gap-2 text-xs min-w-0">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] tabular-nums shrink-0 whitespace-nowrap">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{t('directory.slaBadge', { days: service.slaDays })}</span>
              </span>
              <span
                title={fullFeeTooltip}
                className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-subtle)] tactile-border font-bold tabular-nums text-[var(--text-primary)] min-w-0 max-w-[64%] truncate"
              >
                {fullFeeTooltip}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm font-bold text-[var(--text-primary)]">
              <span>{t('directory.openGuide')}</span>
              <span className="w-8 h-8 rounded-[9px] bg-[var(--brand-primary)] text-[#111111] border-[1.5px] border-[#111111] inline-flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </TiltCard>
  );
}
