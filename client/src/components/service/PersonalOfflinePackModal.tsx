import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Check,
  CheckCircle2,
  Download,
  HardDriveDownload,
  Info,
  Search,
  Star,
  X,
} from 'lucide-react';
import { CATALOG_BY_SLUG, CATALOG_INDEX, TOTAL_CATALOG_CATEGORIES } from '../../data/catalog';
import { filterAndRankServices } from '../../lib/smartSearch';
import type { PersonalPackStatus } from '../../hooks/usePersonalOfflinePack';
import { Modal } from '../ui/Modal';
import { TactileButton } from '../ui/TactileButton';

interface PersonalOfflinePackModalProps {
  open: boolean;
  onClose: () => void;
  selectedSlugs: string[];
  selectedCategoryCount: number;
  status: PersonalPackStatus;
  progress: { loaded: number; total: number };
  notice: string | null;
  pinnedSlugs: string[];
  onToggleSlug: (slug: string) => void;
  onRemoveSlug: (slug: string) => void;
  onApplyPinned: (pinnedSlugs: readonly string[]) => void;
  onClearSelection: () => void;
  onSaveSelected: () => Promise<void>;
  onSaveAll: () => Promise<void>;
  fullPackState: 'idle' | 'saving' | 'saved';
}

export function PersonalOfflinePackModal({
  open,
  onClose,
  selectedSlugs,
  selectedCategoryCount,
  status,
  progress,
  notice,
  pinnedSlugs,
  onToggleSlug,
  onRemoveSlug,
  onApplyPinned,
  onClearSelection,
  onSaveSelected,
  onSaveAll,
  fullPackState,
}: PersonalOfflinePackModalProps) {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [filterQuery, setFilterQuery] = useState('');

  const selectedSet = useMemo(() => new Set(selectedSlugs), [selectedSlugs]);

  const selectedServices = useMemo(
    () =>
      selectedSlugs
        .map((slug) => CATALOG_BY_SLUG.get(slug))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [selectedSlugs],
  );

  const filteredCatalog = useMemo(
    () => filterAndRankServices(CATALOG_INDEX, filterQuery),
    [filterQuery],
  );

  const isSaving = status === 'saving';
  const hasUnaddedPinned = pinnedSlugs.some((slug) => !selectedSet.has(slug));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t('offlinePack.modalTitle')}
      subtitle={t('offlinePack.modalSubtitle')}
    >
      <div className="space-y-4" aria-busy={isSaving || undefined}>
        {/* Selected Summary & Transparent Category Bundle Explanation */}
        <div className="rounded-[12px] bg-[var(--bg-page)] border border-[var(--border-default)] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
              {selectedSlugs.length === 0
                ? t('offlinePack.noneSelected')
                : t('offlinePack.selectedCount', { count: selectedSlugs.length })}
            </span>
            <div className="flex items-center gap-2">
              {status === 'saved' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--border-default)] text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t('offlinePack.availableOffline')}
                </span>
              )}
              {status === 'needs-refresh' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)] text-xs font-semibold">
                  {t('offlinePack.needsRefresh')}
                </span>
              )}
              {selectedSlugs.length > 0 && (
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={onClearSelection}
                  className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:no-underline"
                >
                  {t('offlinePack.clearSelection')}
                </button>
              )}
            </div>
          </div>

          {selectedServices.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label={t('offlinePack.selectedListLabel')}>
              {selectedServices.map((svc) => {
                const title = isTe ? svc.titleTe : svc.titleEn;
                return (
                  <li
                    key={svc.slug}
                    className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-[8px] bg-[var(--bg-surface)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <span className="max-w-[190px] truncate">{title}</span>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => onRemoveSlug(svc.slug)}
                      aria-label={t('offlinePack.removeGuide', { title })}
                      className="min-h-[28px] min-w-[28px] rounded-[6px] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {selectedCategoryCount > 0 && (
            <p className="text-xs text-[var(--text-secondary)] flex items-start gap-1.5 leading-relaxed">
              <Info className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0 mt-0.5" />
              <span>
                {selectedCategoryCount >= TOTAL_CATALOG_CATEGORIES
                  ? t('offlinePack.allCategoriesSelectedNote', {
                      total: TOTAL_CATALOG_CATEGORIES,
                    })
                  : t('offlinePack.categoryBundleNote', {
                      categories: selectedCategoryCount,
                      total: TOTAL_CATALOG_CATEGORIES,
                    })}
              </span>
            </p>
          )}
        </div>

        {/* Optional Quick-Start from Pinned Services (kept distinct from offline-saved status) */}
        {pinnedSlugs.length > 0 && hasUnaddedPinned && (
          <button
            type="button"
            disabled={isSaving}
            onClick={() => onApplyPinned(pinnedSlugs)}
            className="w-full min-h-[42px] px-3.5 rounded-[10px] bg-[var(--bg-subtle)] hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] text-[var(--text-primary)] border border-[var(--border-strong)] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Star className="w-3.5 h-3.5 fill-[var(--brand-primary)] text-[var(--ink-on-primary)]" />
            <span>{t('offlinePack.addPinnedCta', { count: pinnedSlugs.length })}</span>
          </button>
        )}

        {/* Filter & Guide Selection List */}
        <div className="space-y-2">
          <label htmlFor="personal-pack-search" className="sr-only">
            {t('offlinePack.searchPlaceholder')}
          </label>
          <div className="flex items-center gap-2 px-3 rounded-[10px] bg-[var(--bg-page)] tactile-border">
            <Search className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
            <input
              id="personal-pack-search"
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={t('offlinePack.searchPlaceholder')}
              className="w-full min-h-[42px] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
            />
            {filterQuery && (
              <button
                type="button"
                onClick={() => setFilterQuery('')}
                aria-label={t('directory.clearQuery')}
                className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={t('offlinePack.guideListLabel')}
            className="max-h-56 overflow-y-auto scroll-contain rounded-[12px] border border-[var(--border-default)] divide-y divide-[var(--border-default)] bg-[var(--bg-surface)]"
          >
            {filteredCatalog.length === 0 ? (
              <p className="p-4 text-xs text-[var(--text-secondary)] text-center">
                {t('directory.emptyTitle')}
              </p>
            ) : (
              filteredCatalog.map((svc) => {
                const checked = selectedSet.has(svc.slug);
                const title = isTe ? svc.titleTe : svc.titleEn;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    disabled={isSaving}
                    onClick={() => onToggleSlug(svc.slug)}
                    className={`w-full min-h-[46px] px-3.5 py-2 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
                      checked ? 'bg-[var(--bg-subtle)]' : 'hover:bg-[var(--bg-page)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-[6px] border-2 inline-flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[var(--brand-secondary)] border-[var(--brand-secondary)] text-white'
                            : 'bg-[var(--bg-surface)] border-[var(--border-emphasis)]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                        {title}
                      </span>
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)] shrink-0">
                      {t(`directory.categories.${svc.category}`)}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Status Notice */}
        {notice && (
          <p
            role="status"
            className="text-xs font-medium px-3.5 py-2.5 rounded-[10px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)] leading-relaxed"
          >
            {notice}
          </p>
        )}

        {/* Primary & Secondary Pack Actions */}
        <div className="space-y-2.5 pt-1">
          <TactileButton
            variant="primary"
            size="md"
            disabled={selectedSlugs.length === 0 || status === 'saving'}
            onClick={() => void onSaveSelected()}
            className="w-full"
          >
            <HardDriveDownload className="w-4 h-4 shrink-0" />
            <span>
              {status === 'saving'
                ? t('offlinePack.savingProgress', progress)
                : status === 'saved'
                  ? t('offlinePack.savedCta')
                  : t('offlinePack.saveSelectedCta')}
            </span>
          </TactileButton>

          {fullPackState !== 'saved' && (
            <button
              type="button"
              disabled={fullPackState === 'saving' || isSaving}
              onClick={() => void onSaveAll()}
              className="w-full min-h-[42px] px-4 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{t('offlinePack.saveAllFallback', { count: CATALOG_INDEX.length })}</span>
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
