import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  FileBadge2,
  Fingerprint,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  History,
  Home as HomeIcon,
  IdCard,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Star,
  Truck,
  Users,
  Vote,
  X,
} from 'lucide-react';
import {
  CATALOG_BY_SLUG,
  CATALOG_INDEX,
  TOTAL_CATALOG_CATEGORIES,
  getCatalogCategoryCounts,
  getNonEmptyCategories,
  isCatalogPackPersisted,
  prefetchAllCatalogChunks,
} from '../data/catalog';
import {
  AUDIENCE_ROLES,
  type AudienceRole,
  type CatalogCategoryId,
  type CatalogIconKey,
} from '../data/catalog/types';
import { useDiscoveryPrefs } from '../hooks/useDiscoveryPrefs';
import { filterAndRankServices } from '../lib/smartSearch';
import { HeroPreviewCard } from '../components/home/HeroPreviewCard';
import { TiltCard } from '../components/ui/TiltCard';
import { TactileButton } from '../components/ui/TactileButton';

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

export function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isTe = i18n.language === 'te';
  const services = CATALOG_INDEX;
  const { pinnedSlugs, recentSlugs, togglePin, isPinned } = useDiscoveryPrefs();

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | CatalogCategoryId>('all');
  const [selectedRole, setSelectedRole] = useState<AudienceRole | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const [offlinePackState, setOfflinePackState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [offlinePackProgress, setOfflinePackProgress] = useState<{ loaded: number; total: number }>({
    loaded: 0,
    total: TOTAL_CATALOG_CATEGORIES,
  });
  const [offlinePackNotice, setOfflinePackNotice] = useState<string | null>(null);

  // Revalidate persistent CacheStorage on startup so browser cache eviction resets the badge honestly
  useEffect(() => {
    let cancelled = false;
    void isCatalogPackPersisted().then((persisted) => {
      if (!cancelled) {
        setOfflinePackState(persisted ? 'saved' : 'idle');
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSaveAllOffline = async () => {
    setOfflinePackNotice(null);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      const persisted = await isCatalogPackPersisted();
      if (persisted) {
        setOfflinePackState('saved');
        return;
      }
      setOfflinePackState('idle');
      setOfflinePackNotice(t('directory.offlinePackNeedOnline'));
      return;
    }
    setOfflinePackState('saving');
    setOfflinePackProgress({ loaded: 0, total: TOTAL_CATALOG_CATEGORIES });
    try {
      const result = await prefetchAllCatalogChunks((loaded, total) => {
        setOfflinePackProgress({ loaded, total });
      });
      if (result.persisted) {
        setOfflinePackState('saved');
      } else {
        setOfflinePackState('idle');
        setOfflinePackNotice(
          result.reason === 'offline'
            ? t('directory.offlinePackNeedOnline')
            : t('directory.offlinePackSessionOnly'),
        );
      }
    } catch {
      setOfflinePackState('idle');
      setOfflinePackNotice(t('directory.offlinePackFailed'));
    }
  };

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
    let subset = services;
    if (selectedCategory !== 'all') {
      subset = subset.filter((svc) => svc.category === selectedCategory);
    }
    if (selectedRole) {
      subset = subset.filter((svc) => svc.audiences.includes(selectedRole));
    }
    return filterAndRankServices(subset, search);
  }, [services, search, selectedCategory, selectedRole]);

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

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = search.trim();
    if (trimmed) {
      const globalMatches = filterAndRankServices(services, trimmed);
      if (globalMatches.length === 1) {
        navigate(`/service/${globalMatches[0].slug}`);
        return;
      }
      if (
        (selectedCategory !== 'all' || selectedRole !== null) &&
        filteredServices.length === 0 &&
        globalMatches.length > 0
      ) {
        setSelectedCategory('all');
        setSelectedRole(null);
      }
    }
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetAllFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedRole(null);
  };

  const marqueeTop = t('marquee.top', { returnObjects: true }) as string[];
  const marqueeBottom = t('marquee.bottom', { returnObjects: true }) as string[];
  const howSteps = t('howItWorks.steps', { returnObjects: true }) as Array<{
    title: string;
    body: string;
  }>;
  const faqItems = t('faq.items', { returnObjects: true }) as Array<{ q: string; a: string }>;

  return (
    <div>
      {/* 1. SPLIT HERO SECTION */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy + Instant Search */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] tactile-border tactile-shadow-sm text-xs font-bold">
              <span className="px-2 py-0.5 rounded-full bg-[var(--brand-secondary)] text-white text-[10px] uppercase">
                2026
              </span>
              <span>{t('hero.eyebrow')}</span>
            </div>

            <h1
              className="font-display font-bold leading-[1.06] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.15rem, 4.7vw, 3.85rem)' }}
            >
              {t('hero.titleStart')}{' '}
              <span className="pill-highlight bg-[var(--brand-pink)] text-[#111111]">
                {t('hero.titleHighlight')}
              </span>{' '}
              {t('hero.titleEnd')}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Instant Search Bar with / or Ctrl+K shortcut & clear button */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="tactile-focus-border flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-[16px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md max-w-xl"
            >
              <label htmlFor="hero-service-search" className="sr-only">
                {t('hero.searchPlaceholder')}
              </label>
              <div className="flex items-center gap-2 flex-1 px-2.5">
                <Search className="w-5 h-5 text-[var(--text-secondary)] shrink-0" />
                <input
                  ref={searchInputRef}
                  id="hero-service-search"
                  type="text"
                  autoComplete="off"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full min-h-[44px] bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] text-sm sm:text-base focus:outline-none"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label={t('directory.clearQuery')}
                    className="min-h-[36px] min-w-[36px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <kbd
                    aria-hidden="true"
                    className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 rounded-[7px] bg-[var(--bg-subtle)] border border-[var(--border-strong)]/40 text-[11px] font-mono font-bold text-[var(--text-secondary)] shrink-0"
                  >
                    /
                  </kbd>
                )}
              </div>
              <TactileButton type="submit" variant="secondary" size="md" className="shrink-0">
                <span>{t('hero.searchCta')}</span>
                <ArrowRight className="w-4 h-4" />
              </TactileButton>
            </form>

            {/* Trust Checkmarks */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--brand-secondary)]" />
                {t('hero.trustNoLogin')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--brand-secondary)]" />
                {t('hero.trustBilingual')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--brand-secondary)]" />
                {t('hero.trustOffline')}
              </span>
            </div>
          </div>

          {/* Right Hero Interactive 3D Readiness Preview Card */}
          <div className="lg:col-span-6">
            <HeroPreviewCard />
          </div>
        </div>
      </section>

      {/* 2. HIGH-CONTRAST DUAL-BAND TRUST MARQUEE */}
      <section aria-label="CivicEase highlights" className="py-5 overflow-hidden marquee-band">
        <div className="-rotate-[1.1deg] bg-[#111111] text-[#ffd84d] border-y-2 border-[#111111] py-3">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
                {marqueeTop.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-5 text-xs sm:text-sm font-display font-bold tracking-wide uppercase inline-flex items-center gap-5"
                  >
                    <span>{item}</span>
                    <span className="text-[#7be0b6]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="rotate-[0.9deg] -mt-1 bg-[#ffd84d] text-[#111111] border-y-2 border-[#111111] py-3">
          <div className="marquee-track-reverse">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
                {marqueeBottom.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-5 text-xs sm:text-sm font-display font-bold tracking-wide uppercase inline-flex items-center gap-5"
                  >
                    <span>{item}</span>
                    <span>★</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. JELLYKIT-STYLE FAST DISCOVERY DIRECTORY */}
      <section id="services" className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16 lg:py-20 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-secondary)] border border-[#111111]" />
              {t('directory.eyebrow')}
            </div>
            <h2
              className="font-display font-bold leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.75rem)' }}
            >
              {t('directory.titleStart')}{' '}
              <span className="pill-highlight bg-[var(--brand-primary)] text-[#111111]">
                {t('directory.titleHighlight')}
              </span>{' '}
              {t('directory.titleEnd')}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t('directory.subtitle')}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
            <button
              type="button"
              disabled={offlinePackState === 'saving'}
              onClick={() => void handleSaveAllOffline()}
              className={`min-h-[44px] px-4 rounded-[12px] text-xs sm:text-sm font-bold tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 cursor-pointer transition-colors ${
                offlinePackState === 'saved'
                  ? 'bg-[var(--brand-accent)] text-[#111111]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-[#111111]'
              }`}
            >
              {offlinePackState === 'saved' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <Download className="w-4 h-4 shrink-0" />
              )}
              <span>
                {offlinePackState === 'saving'
                  ? t('directory.offlinePackSaving', offlinePackProgress)
                  : offlinePackState === 'saved'
                    ? t('directory.offlinePackSaved', { count: services.length })
                    : t('directory.offlinePackCta', { count: services.length })}
              </span>
            </button>
            {offlinePackNotice && (
              <p role="status" className="text-xs font-semibold text-[var(--status-danger)] max-w-xs lg:text-right">
                {offlinePackNotice}
              </p>
            )}
          </div>
        </div>

        {/* Pinned & Recently Visited Quick-Return Strip */}
        {(pinnedServices.length > 0 || recentServices.length > 0) && (
          <div className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-4 sm:p-5 space-y-4">
            {pinnedServices.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  <Star className="w-3.5 h-3.5 fill-[var(--brand-primary)] text-[#111111]" />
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
                        className="min-h-[40px] px-3 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-[#111111] transition-colors"
                      >
                        <span>{isTe ? svc.titleTe : svc.titleEn}</span>
                        <span className="text-[11px] font-semibold opacity-75">
                          {svc.officialFeeLabel}
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => togglePin(svc.slug)}
                        aria-label={t('directory.unpinService', {
                          title: isTe ? svc.titleTe : svc.titleEn,
                        })}
                        className="min-h-[40px] min-w-[36px] border-l border-[var(--border-strong)]/30 inline-flex items-center justify-center hover:bg-[var(--bg-subtle)] cursor-pointer"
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
                  <History className="w-3.5 h-3.5 text-[var(--brand-secondary)]" />
                  <span>{t('directory.recentHeading')}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentServices.map((svc) => (
                    <Link
                      key={`recent-${svc.slug}`}
                      to={`/service/${svc.slug}`}
                      className="min-h-[40px] px-3.5 rounded-[10px] bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border hover:bg-[var(--brand-primary)] hover:text-[#111111] transition-colors inline-flex items-center gap-2 text-xs sm:text-sm font-bold"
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

        {/* Sticky Horizontal Category Bar with Counts + Quick Role Chips */}
        <div className="sticky top-[74px] z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-[var(--bg-page)]/95 backdrop-blur-md border-y-2 border-[var(--border-strong)]/15 space-y-2.5">
          {/* Category Pills (only categories with >= 1 service) */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[44px] px-3.5 rounded-[12px] text-xs sm:text-sm font-bold cursor-pointer tactile-press shrink-0 inline-flex items-center gap-2 ${
                selectedCategory === 'all'
                  ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_0px_var(--shadow-color)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span>{t('directory.all')}</span>
              <span className="px-1.5 py-0.5 rounded-[6px] bg-black/10 text-[11px] tabular-nums">
                {services.length}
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
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[44px] px-3.5 rounded-[12px] text-xs sm:text-sm font-bold cursor-pointer tactile-press shrink-0 inline-flex items-center gap-2 ${
                    active
                      ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_0px_var(--shadow-color)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span>{t(`directory.categories.${cat}`)}</span>
                  <span className="px-1.5 py-0.5 rounded-[6px] bg-black/10 text-[11px] tabular-nums">
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Audience / Role Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0 pr-1">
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
                  onClick={() => setSelectedRole(active ? null : role)}
                  className={`min-h-[36px] px-3 rounded-full text-xs font-bold cursor-pointer transition-colors shrink-0 ${
                    active
                      ? 'bg-[var(--brand-secondary)] text-white border-2 border-[#111111]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[1.5px] border-[var(--border-strong)]/60 hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {t(`directory.roles.${role}`)}
                </button>
              );
            })}
            {(search || selectedCategory !== 'all' || selectedRole) && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-[36px] px-3 rounded-full text-xs font-bold text-[var(--brand-secondary)] hover:underline cursor-pointer shrink-0 ml-auto"
              >
                {t('directory.resetFilters')}
              </button>
            )}
          </div>
        </div>

        {/* Service Cards Bento Grid */}
        {filteredServices.length === 0 ? (
          <div className="p-10 rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md text-center space-y-3">
            <h3 className="text-lg font-bold">{t('directory.emptyTitle')}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{t('directory.emptyBody')}</p>
            <TactileButton variant="primary" size="sm" onClick={resetAllFilters}>
              {t('directory.clearSearch', { count: services.length })}
            </TactileButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((svc) => {
              const accent = CATEGORY_ACCENTS[svc.category];
              const Icon = ICON_MAP[svc.icon];
              const pinned = isPinned(svc.slug);
              const title = isTe ? svc.titleTe : svc.titleEn;

              return (
                <TiltCard key={svc.slug} maxTilt={3.5} className="h-full">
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
                          {t(`directory.categories.${svc.category}`)}
                        </span>
                      </span>

                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        <span className="px-2 py-0.5 rounded-full bg-white text-[#111111] border-[1.5px] border-[#111111] text-[10px] font-bold uppercase">
                          {t(`directory.jurisdictions.${svc.jurisdiction}`)}
                        </span>
                        <button
                          type="button"
                          aria-pressed={pinned}
                          aria-label={
                            pinned
                              ? t('directory.unpinService', { title })
                              : t('directory.pinService', { title })
                          }
                          onClick={() => togglePin(svc.slug)}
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
                      to={`/service/${svc.slug}`}
                      className="p-5 flex-1 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--brand-secondary)] transition-colors">
                          {title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {isTe ? svc.taglineTe : svc.taglineEn}
                        </p>
                      </div>

                      <div className="space-y-3.5 pt-3 border-t-2 border-dashed border-[var(--border-strong)]/25">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] tabular-nums">
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('directory.slaBadge', { days: svc.slaDays })}</span>
                          </span>
                          <span className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-subtle)] tactile-border font-bold tabular-nums text-[var(--text-primary)] shrink-0">
                            {t('directory.officialFee')}: {svc.officialFeeLabel}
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
            })}
          </div>
        )}
      </section>

      {/* 4. HOW CIVICEASE WORKS (3-STEP NUMBERED CARDS) */}
      <section
        id="how-it-works"
        className="border-y-2 border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 py-16 lg:py-24"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-secondary)] border border-[#111111]" />
              {t('howItWorks.eyebrow')}
            </div>
            <h2
              className="font-display font-bold leading-[1.15]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)' }}
            >
              {t('howItWorks.titleStart')}{' '}
              <span className="pill-highlight bg-[var(--brand-accent)] text-[#111111]">
                {t('howItWorks.titleHighlight')}
              </span>{' '}
              {t('howItWorks.titleEnd')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {howSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-6 pt-8 space-y-2.5"
              >
                <span className="absolute -top-5 left-5 w-10 h-10 rounded-full bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_0px_#111111] font-display font-bold text-base inline-flex items-center justify-center tabular-nums">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold leading-snug">{step.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACCORDION FAQ SECTION (ELEVORA SPLIT LAYOUT) */}
      <section id="faq" className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-secondary)] border border-[#111111]" />
              {t('faq.eyebrow')}
            </div>
            <h2
              className="font-display font-bold leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.85rem)' }}
            >
              {t('faq.titleStart')}
              <br />
              <span className="pill-highlight bg-[var(--brand-accent)] text-[#111111] mt-2">
                {t('faq.titleHighlight')}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">{t('faq.subtitle')}</p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-[16px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className={`w-full min-h-[60px] px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                      isOpen
                        ? 'bg-[var(--brand-primary)] text-[#111111] border-b-2 border-[var(--border-strong)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span>{item.q}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#111111] border-[1.5px] border-[#111111] inline-flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 py-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PRE-FOOTER YELLOW CTA BANNER */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pb-20">
        <div className="relative overflow-hidden rounded-[24px] bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[8px_8px_0px_0px_var(--shadow-color)] px-6 py-12 sm:px-12 sm:py-16 text-center space-y-5">
          {/* Geometric Corner Accents */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-6 -right-6 w-24 h-24 rounded-[18px] bg-[var(--brand-accent)] border-2 border-[#111111] rotate-12"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-8 -left-6 w-24 h-24 rounded-full bg-[var(--brand-pink)] border-2 border-[#111111]"
          />

          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest">{t('ctaBanner.eyebrow')}</p>
            <h2
              className="font-display font-bold leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.9rem)' }}
            >
              {t('ctaBanner.titleStart')}{' '}
              <span className="pill-highlight bg-[var(--brand-secondary)] text-white">
                {t('ctaBanner.titleHighlight')}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/85">{t('ctaBanner.subtitle')}</p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#services"
                className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#111111] text-[#faf7f0] border-2 border-[#111111] shadow-[4px_4px_0px_0px_#111111] tactile-press inline-flex items-center gap-2 font-bold text-sm sm:text-base"
              >
                <span>{t('ctaBanner.primary', { count: services.length })}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/service/indian-passport"
                className="min-h-[48px] px-6 py-3 rounded-[12px] bg-white text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_0px_#111111] tactile-press inline-flex items-center gap-2 font-bold text-sm sm:text-base"
              >
                {t('ctaBanner.secondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
