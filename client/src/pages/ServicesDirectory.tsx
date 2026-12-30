import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HardDriveDownload,
  History,
  Search,
  Star,
  Users,
  X,
} from 'lucide-react';
import {
  CATALOG_BY_SLUG,
  CATALOG_INDEX,
  getCatalogCategoryCounts,
  getNonEmptyCategories,
} from '../data/catalog';
import {
  AUDIENCE_ROLES,
  CATALOG_CATEGORIES,
  type AudienceRole,
  type CatalogCategoryId,
} from '../data/catalog/types';
import { useDiscoveryPrefs } from '../hooks/useDiscoveryPrefs';
import { useOfflinePack } from '../hooks/useOfflinePack';
import { usePersonalOfflinePack } from '../hooks/usePersonalOfflinePack';
import { filterAndRankServices } from '../lib/smartSearch';
import { OfflinePackButton } from '../components/service/OfflinePackButton';
import { PersonalOfflinePackModal } from '../components/service/PersonalOfflinePackModal';
import { ServiceCard } from '../components/service/ServiceCard';
import { TactileButton } from '../components/ui/TactileButton';

const PAGE_SIZE = 12;

function parseCategoryParam(raw: string | null): 'all' | CatalogCategoryId {
  if (raw && (CATALOG_CATEGORIES as readonly string[]).includes(raw)) {
    return raw as CatalogCategoryId;
  }
  return 'all';
}

function parseAudienceParam(raw: string | null): AudienceRole | null {
  if (raw && (AUDIENCE_ROLES as readonly string[]).includes(raw)) {
    return raw as AudienceRole;
  }
  return null;
}

function parsePageParam(raw: string | null): number {
  const num = Number(raw);
  return Number.isInteger(num) && num >= 1 ? num : 1;
}

export function ServicesDirectory() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [searchParams, setSearchParams] = useSearchParams();
  const { pinnedSlugs, recentSlugs, togglePin, isPinned } = useDiscoveryPrefs();
  const fullPack = useOfflinePack();
  const personalPack = usePersonalOfflinePack();
  const [packModalOpen, setPackModalOpen] = useState(false);

  const handleSaveAllOffline = async () => {
    await fullPack.saveAllOffline();
    await personalPack.refreshAvailability();
  };

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const query = searchParams.get('q') ?? '';
  const selectedCategory = parseCategoryParam(searchParams.get('category'));
  const selectedRole = parseAudienceParam(searchParams.get('audience'));
  const showAll = searchParams.get('all') === '1';
  const rawPage = parsePageParam(searchParams.get('page'));

  // Instant search keyboard shortcut: '/' or Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
        return;
      }

      if (e.key === '/' && !isEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => getCatalogCategoryCounts(), []);
  const visibleCategories = useMemo(() => getNonEmptyCategories(), []);

  const filteredServices = useMemo(() => {
    let subset = CATALOG_INDEX;
    if (selectedCategory !== 'all') {
      subset = subset.filter((svc) => svc.category === selectedCategory);
    }
    if (selectedRole) {
      subset = subset.filter((svc) => svc.audiences.includes(selectedRole));
    }
    return filterAndRankServices(subset, query);
  }, [query, selectedCategory, selectedRole]);

  const hasActiveFilters = Boolean(query || selectedCategory !== 'all' || selectedRole);
  const totalPages = Math.max(1, Math.ceil(filteredServices.length / PAGE_SIZE));
  const currentPage = Math.min(rawPage, totalPages);
  const isPaginated = !showAll && !hasActiveFilters && filteredServices.length > PAGE_SIZE;

  const displayedServices = useMemo(() => {
    if (!isPaginated) return filteredServices;
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredServices.slice(start, start + PAGE_SIZE);
  }, [filteredServices, isPaginated, currentPage]);

  const pinnedServices = useMemo(
    () =>
      pinnedSlugs
        .map((slug) => CATALOG_BY_SLUG.get(slug))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [pinnedSlugs],
  );

  const recentServices = useMemo(
    () =>
      recentSlugs
        .map((slug) => CATALOG_BY_SLUG.get(slug))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [recentSlugs],
  );

  const updateParams = (
    mutator: (next: URLSearchParams) => void,
    options?: { replace?: boolean; scrollToGrid?: boolean },
  ) => {
    const next = new URLSearchParams(searchParams);
    mutator(next);
    setSearchParams(next, { replace: options?.replace ?? false });
    if (options?.scrollToGrid) {
      gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQueryChange = (value: string) => {
    updateParams(
      (next) => {
        if (value) next.set('q', value);
        else next.delete('q');
        next.delete('page');
      },
      { replace: true },
    );
  };

  const handleCategoryChange = (cat: 'all' | CatalogCategoryId) => {
    updateParams((next) => {
      if (cat === 'all') next.delete('category');
      else next.set('category', cat);
      next.delete('page');
    });
  };

  const handleRoleToggle = (role: AudienceRole) => {
    updateParams((next) => {
      if (selectedRole === role) next.delete('audience');
      else next.set('audience', role);
      next.delete('page');
    });
  };

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    updateParams(
      (next) => {
        if (clamped <= 1) next.delete('page');
        else next.set('page', String(clamped));
        next.delete('all');
      },
      { scrollToGrid: true },
    );
  };

  const handleToggleShowAll = () => {
    updateParams(
      (next) => {
        if (showAll) next.delete('all');
        else next.set('all', '1');
        next.delete('page');
      },
      { scrollToGrid: true },
    );
  };

  const resetAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      {/* Top Bar: Back Home + Personal Offline Pack + Complete Offline Pack */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('directory.backHome')}</span>
        </Link>

        <div className="flex flex-wrap items-start gap-2.5">
          <button
            type="button"
            onClick={() => setPackModalOpen(true)}
            className={`min-h-[44px] px-4 rounded-[10px] text-xs sm:text-sm font-semibold tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 cursor-pointer transition-colors ${
              personalPack.status === 'saved'
                ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)]'
            }`}
          >
            {personalPack.status === 'saved' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <HardDriveDownload className="w-4 h-4 shrink-0" />
            )}
            <span>
              {personalPack.selectedSlugs.length > 0
                ? t('offlinePack.triggerSelected', { count: personalPack.selectedSlugs.length })
                : t('offlinePack.triggerEmpty')}
            </span>
          </button>

          <OfflinePackButton align="end" />
        </div>
      </div>

      {/* Directory Header + Prominent Search Bar */}
      <header className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-6 sm:p-8 space-y-5">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-text)]">
            <span className="w-2 h-2 rounded-full bg-[var(--brand-secondary)]" aria-hidden="true" />
            {t('directory.eyebrow')}
          </div>
          <h1
            className="font-display font-bold leading-[1.12] text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.7rem)' }}
          >
            {t('directory.pageTitle', { count: CATALOG_INDEX.length })}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            {t('directory.pageSubtitle')}
          </p>
        </div>

        <div className="tactile-focus-border flex items-center gap-2 p-2 rounded-[14px] bg-[var(--bg-page)] tactile-border max-w-2xl">
          <label htmlFor="directory-service-search" className="sr-only">
            {t('directory.searchPlaceholder')}
          </label>
          <Search className="w-5 h-5 text-[var(--text-secondary)] ml-2 shrink-0" />
          <input
            ref={searchInputRef}
            id="directory-service-search"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={t('directory.searchPlaceholder')}
            className="min-w-0 flex-1 w-full min-h-[44px] bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] text-sm sm:text-base focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                handleQueryChange('');
                searchInputRef.current?.focus();
              }}
              aria-label={t('directory.clearQuery')}
              className="min-h-[38px] min-w-[38px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="hidden sm:inline-flex items-center px-2 py-1 mr-1 rounded-[7px] bg-[var(--bg-surface)] border border-[var(--border-strong)]/40 text-[11px] font-mono font-bold text-[var(--text-secondary)] shrink-0"
            >
              /
            </kbd>
          )}
        </div>
      </header>

      {/* Pinned & Recently Visited Quick-Return Strip */}
      {(pinnedServices.length > 0 || recentServices.length > 0) && (
        <div className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-4 sm:p-5 space-y-4">
          {pinnedServices.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                <Star className="w-3.5 h-3.5 fill-[var(--brand-primary)] text-[var(--ink-on-primary)]" />
                <span>{t('directory.pinnedHeading')}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {pinnedServices.map((svc) => (
                  <div
                    key={`pin-${svc.slug}`}
                    className="inline-flex items-center rounded-[10px] bg-[var(--bg-page)] tactile-border overflow-hidden"
                  >
                    <Link
                      to={`/service/${svc.slug}`}
                      className="min-h-[40px] px-3 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] transition-colors"
                    >
                      <span>{isTe ? svc.titleTe : svc.titleEn}</span>
                      <span className="text-[11px] font-medium opacity-75">
                        {svc.officialFeeLabel}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => togglePin(svc.slug)}
                      aria-label={t('directory.unpinService', {
                        title: isTe ? svc.titleTe : svc.titleEn,
                      })}
                      className="min-h-[40px] min-w-[36px] border-l border-[var(--border-default)] inline-flex items-center justify-center hover:bg-[var(--bg-subtle)] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {recentServices.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                <History className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                <span>{t('directory.recentHeading')}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentServices.map((svc) => (
                  <Link
                    key={`recent-${svc.slug}`}
                    to={`/service/${svc.slug}`}
                    className="min-h-[40px] px-3.5 rounded-[10px] bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] transition-colors inline-flex items-center gap-2 text-xs sm:text-sm font-semibold"
                  >
                    <span>{isTe ? svc.titleTe : svc.titleEn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Zero-Scrollbar Bento Category Dock (Wrap on md+, Swipe w/ hidden scrollbar on mobile) + Single-Row Audience Chips */}
      <div
        ref={gridTopRef}
        className="scroll-mt-24 rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-4 sm:p-5 space-y-3.5"
      >
        {/* Category Pills: zero scrollbar on desktop, touch-swipe with hidden scrollbar on mobile */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar md:flex-wrap md:overflow-visible pb-0.5 md:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`min-h-[42px] px-3.5 rounded-[10px] text-xs sm:text-sm font-semibold cursor-pointer tactile-press shrink-0 inline-flex items-center gap-2 ${
              selectedCategory === 'all'
                ? 'bg-[var(--brand-secondary)] text-white border border-transparent tactile-shadow-sm'
                : 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <span>{t('directory.all')}</span>
            <span
              className={`px-1.5 py-0.5 rounded-[6px] text-[11px] tabular-nums ${
                selectedCategory === 'all'
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {CATALOG_INDEX.length}
            </span>
          </button>

          {visibleCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={`min-h-[42px] px-3.5 rounded-[10px] text-xs sm:text-sm font-semibold cursor-pointer tactile-press shrink-0 inline-flex items-center gap-2 ${
                  active
                    ? 'bg-[var(--brand-secondary)] text-white border border-transparent tactile-shadow-sm'
                    : 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <span>{t(`directory.categories.${cat}`)}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-[6px] text-[11px] tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Single-Row Audience Filter Chips */}
        <div className="flex flex-wrap md:flex-nowrap items-center gap-1.5 pt-2.5 border-t border-[var(--border-default)] overflow-x-auto no-scrollbar">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0 pr-1 whitespace-nowrap">
            <Users className="w-3.5 h-3.5" />
            {t('directory.roleFilterLabel')}:
          </span>
          {AUDIENCE_ROLES.map((role) => {
            const active = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                aria-pressed={active}
                onClick={() => handleRoleToggle(role)}
                className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                  active
                    ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]'
                    : 'bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {t(`directory.roles.${role}`)}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="min-h-[36px] px-2.5 rounded-full text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer shrink-0 whitespace-nowrap md:ml-auto"
            >
              {t('directory.resetFilters')}
            </button>
          )}
        </div>
      </div>

      {/* Results Summary Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
        <span data-testid="directory-results-summary" className="tabular-nums">
          {t('directory.resultsSummary', {
            shown: displayedServices.length,
            total: filteredServices.length,
          })}
        </span>
        {!hasActiveFilters && filteredServices.length > PAGE_SIZE && (
          <button
            type="button"
            onClick={handleToggleShowAll}
            className="text-xs sm:text-sm font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
          >
            {showAll
              ? t('directory.showPaginatedToggle')
              : t('directory.showAllToggle', { count: filteredServices.length })}
          </button>
        )}
      </div>

      {/* Service Cards Bento Grid (Exact same ServiceCard size) */}
      {filteredServices.length === 0 ? (
        <div className="p-10 rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md text-center space-y-3">
          <h2 className="text-lg font-bold">{t('directory.emptyTitle')}</h2>
          <p className="text-sm text-[var(--text-secondary)]">{t('directory.emptyBody')}</p>
          <TactileButton variant="primary" size="sm" onClick={resetAllFilters}>
            {t('directory.clearSearch', { count: CATALOG_INDEX.length })}
          </TactileButton>
        </div>
      ) : (
        <div
          data-testid="directory-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedServices.map((svc) => (
            <ServiceCard
              key={svc.slug}
              service={svc}
              pinned={isPinned(svc.slug)}
              onTogglePin={togglePin}
            />
          ))}
        </div>
      )}

      {/* Clean Pagination Bar (12 cards per page + Show all toggle) */}
      {isPaginated && (
        <nav
          aria-label="Service directory pagination"
          className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-[var(--border-strong)]/15"
        >
          <div className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] tabular-nums">
            {t('directory.pageStatus', { current: currentPage, total: totalPages })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="min-h-[42px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border text-xs sm:text-sm font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t('directory.prevPage')}</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const active = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handlePageChange(pageNum)}
                  className={`min-h-[42px] min-w-[42px] px-3 rounded-[10px] text-xs sm:text-sm font-semibold tabular-nums cursor-pointer tactile-press ${
                    active
                      ? 'bg-[var(--brand-secondary)] text-white border border-transparent tactile-shadow-sm'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="min-h-[42px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border text-xs sm:text-sm font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)]"
            >
              <span>{t('directory.nextPage')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleShowAll}
            className="min-h-[42px] px-4 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
          >
            {t('directory.showAllToggle', { count: filteredServices.length })}
          </button>
        </nav>
      )}

      <PersonalOfflinePackModal
        open={packModalOpen}
        onClose={() => setPackModalOpen(false)}
        selectedSlugs={personalPack.selectedSlugs}
        selectedCategoryCount={personalPack.selectedCategories.length}
        status={personalPack.status}
        progress={personalPack.progress}
        notice={personalPack.notice}
        pinnedSlugs={pinnedSlugs}
        onToggleSlug={personalPack.toggleSlug}
        onRemoveSlug={personalPack.removeSlug}
        onApplyPinned={personalPack.applyPinnedSlugs}
        onClearSelection={personalPack.clearSelection}
        onSaveSelected={personalPack.saveSelectedOffline}
        onSaveAll={handleSaveAllOffline}
        fullPackState={fullPack.state}
      />
    </div>
  );
}
