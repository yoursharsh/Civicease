import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Baby,
  BadgeCheck,
  Car,
  ChevronRight,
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
  identity: {
    headerBg: 'bg-[var(--status-warn-bg)]',
    headerText: 'text-[var(--status-warn-text)]',
  },
  meeseva: {
    headerBg: 'bg-[var(--brand-accent)]',
    headerText: 'text-[var(--ink-on-accent)]',
  },
  'ts-welfare': {
    headerBg: 'bg-[var(--brand-pink)]',
    headerText: 'text-[var(--ink-on-tint)]',
  },
  'central-welfare': {
    headerBg: 'bg-[var(--brand-sky)]',
    headerText: 'text-[var(--ink-on-tint)]',
  },
  students: {
    headerBg: 'bg-[var(--brand-accent)]',
    headerText: 'text-[var(--ink-on-accent)]',
  },
  transport: {
    headerBg: 'bg-[var(--brand-sky)]',
    headerText: 'text-[var(--ink-on-tint)]',
  },
  health: {
    headerBg: 'bg-[var(--success-bg)]',
    headerText: 'text-[var(--success-text)]',
  },
  'utilities-msme': {
    headerBg: 'bg-[var(--status-warn-bg)]',
    headerText: 'text-[var(--status-warn-text)]',
  },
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
    <article className="h-full flex flex-col rounded-[16px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm tactile-press-md overflow-hidden group relative">
      {/* Soft Tinted Category Header Strip */}
      <div
        className={`${accent.headerBg} ${accent.headerText} px-4 py-3 border-b border-[var(--border-default)] flex items-center justify-between gap-2`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-[9px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] inline-flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider truncate">
            {t(`directory.categories.${service.category}`)}
          </span>
        </span>

        <div className="inline-flex items-center gap-1.5 shrink-0">
          <span className="px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] text-[10px] font-semibold uppercase">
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
            className={`min-h-[38px] min-w-[38px] rounded-[9px] border inline-flex items-center justify-center cursor-pointer transition-colors ${
              pinned
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border-[var(--border-emphasis)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-strong)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <Star className={`w-4 h-4 ${pinned ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Card Body Link */}
      <Link
        to={`/service/${service.slug}`}
        className="p-5 flex-1 flex flex-col justify-between gap-5"
      >
        <div className="space-y-2">
          <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
            {title}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isTe ? service.taglineTe : service.taglineEn}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-[var(--border-default)]">
          <div className="flex items-center justify-between gap-2 text-xs min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] tabular-nums shrink-0 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{t('directory.slaBadge', { days: service.slaDays })}</span>
            </span>
            <span
              title={fullFeeTooltip}
              className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-default)] font-semibold tabular-nums text-[var(--text-primary)] min-w-0 max-w-[64%] truncate"
            >
              {fullFeeTooltip}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm font-semibold text-[var(--accent-text)]">
            <span>{t('directory.openGuide')}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </div>
        </div>
      </Link>
    </article>
  );
}
