import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle2, FileStack, LifeBuoy, Minus, Plus, Search, X } from 'lucide-react';
import {
  CATALOG_BY_SLUG,
  CATALOG_INDEX,
  getCatalogCategoryCounts,
  getNonEmptyCategories,
} from '../data/catalog';
import { useDiscoveryPrefs } from '../hooks/useDiscoveryPrefs';
import { filterAndRankServices } from '../lib/smartSearch';
import { HeroPreviewCard } from '../components/home/HeroPreviewCard';
import { OfflinePackButton } from '../components/service/OfflinePackButton';
import { ServiceCard } from '../components/service/ServiceCard';
import { TactileButton } from '../components/ui/TactileButton';

const FEATURED_SLUGS = [
  'indian-passport',
  'telangana-driving-licence',
  'telangana-income-certificate',
  'telangana-caste-certificate',
  'telangana-epass-scholarship',
  'pan-card',
] as const;

export function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isTe = i18n.language === 'te';
  const totalCount = CATALOG_INDEX.length;
  const { togglePin, isPinned } = useDiscoveryPrefs();

  const heroSearchRef = useRef<HTMLInputElement | null>(null);
  const heroFormRef = useRef<HTMLFormElement | null>(null);
  const [heroSearch, setHeroSearch] = useState('');
  const [heroDropdownOpen, setHeroDropdownOpen] = useState(false);
  const [sectionSearch, setSectionSearch] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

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
        heroSearchRef.current?.focus();
        heroSearchRef.current?.select();
        return;
      }

      if (e.key === '/' && !isEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        heroSearchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close hero quick-jump dropdown when clicking outside
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (heroFormRef.current && !heroFormRef.current.contains(e.target as Node)) {
        setHeroDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const categoryCounts = useMemo(() => getCatalogCategoryCounts(), []);
  const visibleCategories = useMemo(() => getNonEmptyCategories(), []);

  const featuredServices = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => CATALOG_BY_SLUG.get(slug)).filter(
        (svc): svc is NonNullable<typeof svc> => Boolean(svc),
      ),
    [],
  );

  const heroMatches = useMemo(() => {
    const trimmed = heroSearch.trim();
    if (!trimmed) return [];
    return filterAndRankServices(CATALOG_INDEX, trimmed);
  }, [heroSearch]);

  const navigateToDirectorySearch = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    setHeroDropdownOpen(false);
    if (trimmed) {
      navigate(`/services?q=${encodeURIComponent(trimmed)}`);
      return;
    }
    navigate('/services');
  };

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigateToDirectorySearch(heroSearch);
  };

  const handleSectionSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigateToDirectorySearch(sectionSearch);
  };

  const marqueeTop = t('marquee.top', { returnObjects: true }) as string[];
  const howSteps = t('howItWorks.steps', { returnObjects: true }) as Array<{
    title: string;
    body: string;
  }>;
  const faqItems = t('faq.items', { returnObjects: true }) as Array<{ q: string; a: string }>;
  const remainingCount = Math.max(0, totalCount - featuredServices.length);

  return (
    <div>
      {/* 1. SPLIT HERO SECTION */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-18">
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

            {/* Hero Search Bar with Quick-Jump Dropdown -> /services?q=... */}
            <form
              ref={heroFormRef}
              onSubmit={handleHeroSearchSubmit}
              className="relative max-w-xl"
            >
              <div className="tactile-focus-border flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-[16px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md">
                <label htmlFor="hero-service-search" className="sr-only">
                  {t('hero.searchPlaceholder')}
                </label>
                <div className="flex items-center gap-2 min-w-0 flex-1 px-2.5">
                  <Search className="w-5 h-5 text-[var(--text-secondary)] shrink-0" />
                  <input
                    ref={heroSearchRef}
                    id="hero-service-search"
                    type="text"
                    autoComplete="off"
                    value={heroSearch}
                    onFocus={() => setHeroDropdownOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setHeroDropdownOpen(false);
                    }}
                    onChange={(e) => {
                      setHeroSearch(e.target.value);
                      setHeroDropdownOpen(true);
                    }}
                    placeholder={t('hero.searchPlaceholder')}
                    className="min-w-0 flex-1 w-full min-h-[44px] bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] text-sm sm:text-base focus:outline-none"
                  />
                  {heroSearch ? (
                    <button
                      type="button"
                      onClick={() => {
                        setHeroSearch('');
                        heroSearchRef.current?.focus();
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
                <TactileButton
                  type="submit"
                  variant="secondary"
                  size="md"
                  className="shrink-0 !bg-[#6366F1] hover:!bg-[#4F46E5] !text-[#FFFFFF] focus-visible:outline-[#6366F1]"
                >
                  <span>{t('hero.searchCta')}</span>
                  <ArrowRight className="w-4 h-4" />
                </TactileButton>
              </div>

              {/* Instant Top-4 Quick-Jump Dropdown */}
              {heroDropdownOpen && heroSearch.trim().length > 0 && (
                <div
                  role="region"
                  aria-label="Quick search suggestions"
                  className="absolute left-0 right-0 top-full mt-2 z-30 rounded-[16px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md overflow-hidden"
                >
                  {heroMatches.length === 0 ? (
                    <div className="px-4 py-3.5 text-sm text-[var(--text-secondary)]">
                      {t('directory.emptyTitle')}
                    </div>
                  ) : (
                    <>
                      <ul className="divide-y divide-[var(--border-strong)]/15">
                        {heroMatches.slice(0, 4).map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              to={`/service/${svc.slug}`}
                              onClick={() => setHeroDropdownOpen(false)}
                              className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[var(--bg-subtle)] transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                                  {isTe ? svc.titleTe : svc.titleEn}
                                </div>
                                <div className="text-xs text-[var(--text-secondary)] truncate">
                                  {t(`directory.categories.${svc.category}`)} · {svc.officialFeeLabel}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[var(--brand-secondary)] shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/services?q=${encodeURIComponent(heroSearch.trim())}`}
                        onClick={() => setHeroDropdownOpen(false)}
                        className="px-4 py-2.5 bg-[var(--brand-primary)] text-[#111111] border-t-2 border-[#111111] font-bold text-xs sm:text-sm flex items-center justify-between gap-2 hover:brightness-95 transition-all"
                      >
                        <span>{t('hero.viewAllResults', { count: heroMatches.length })}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </>
                  )}
                </div>
              )}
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

      {/* 2. SINGLE CLEAN EDGE-FADED TRUST STRIP */}
      <section
        aria-label="CivicEase highlights"
        className="border-y-2 border-[var(--border-strong)] bg-[#111111] text-[#ffd84d] py-3 overflow-hidden marquee-band"
      >
        <div className="marquee-edge-fade">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
                {marqueeTop.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-6 text-xs sm:text-sm font-display font-bold tracking-wide uppercase inline-flex items-center gap-6"
                  >
                    <span>{item}</span>
                    <span className="text-[#7be0b6]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED TOP-6 GUIDES & QUICK CATEGORY JUMP DOCK */}
      <section id="services" className="max-w-[1180px] mx-auto px-4 sm:px-6 py-16 lg:py-20 space-y-7">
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

          <OfflinePackButton align="end" />
        </div>

        {/* Compact Directory Search + Wrap-Friendly 8-Category Jump Dock (Zero Scrollbar) */}
        <div className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-4 sm:p-5 space-y-4">
          <form
            onSubmit={handleSectionSearchSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <label htmlFor="home-directory-search" className="sr-only">
              {t('directory.searchPlaceholder')}
            </label>
            <div className="tactile-focus-border flex items-center gap-2 min-w-0 flex-1 px-3 rounded-[12px] bg-[var(--bg-page)] tactile-border">
              <Search className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
              <input
                id="home-directory-search"
                type="text"
                autoComplete="off"
                value={sectionSearch}
                onChange={(e) => setSectionSearch(e.target.value)}
                placeholder={t('directory.searchPlaceholder')}
                className="min-w-0 flex-1 w-full min-h-[44px] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
              />
              {sectionSearch && (
                <button
                  type="button"
                  onClick={() => setSectionSearch('')}
                  aria-label={t('directory.clearQuery')}
                  className="min-h-[34px] min-w-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <TactileButton
              type="submit"
              variant="secondary"
              size="sm"
              className="min-h-[46px] shrink-0 !bg-[#6366F1] hover:!bg-[#4F46E5] !text-[#FFFFFF] focus-visible:outline-[#6366F1]"
            >
              <span>{t('hero.searchCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </TactileButton>
          </form>

          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              {t('directory.quickJumpLabel')}
            </div>
            <div className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {visibleCategories.map((cat) => (
                <Link
                  key={cat}
                  to={`/services?category=${cat}`}
                  className="min-h-[40px] px-3 lg:px-2.5 xl:px-3 rounded-[11px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--brand-primary)] hover:text-[#111111] transition-colors inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold whitespace-nowrap shrink-0"
                >
                  <span>{t(`directory.categories.${cat}`)}</span>
                  <span className="px-1.5 py-0.5 rounded-[6px] bg-black/10 text-[11px] tabular-nums">
                    {categoryCounts[cat]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Curated Top-6 Bento Grid (2×3 on desktop, exact ServiceCard size) */}
        <div
          data-testid="home-featured-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredServices.map((svc) => (
            <ServiceCard
              key={svc.slug}
              service={svc}
              pinned={isPinned(svc.slug)}
              onTogglePin={togglePin}
            />
          ))}
        </div>

        {/* Prominent Explore All 50 CTA */}
        <div className="pt-2 flex justify-center">
          <Link
            to="/services"
            className="min-h-[52px] px-7 py-3.5 rounded-[14px] bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[5px_5px_0px_0px_var(--shadow-color)] tactile-press inline-flex items-center gap-2.5 font-display font-bold text-sm sm:text-base"
          >
            <span>
              {t('directory.exploreAllCta', {
                count: totalCount,
                more: remainingCount,
              })}
            </span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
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
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24 lg:self-start">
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

            {/* Compact Bilingual Help Card to balance FAQ column height */}
            <div className="pt-2">
              <div className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-5 space-y-3.5">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                    {t('faq.helpTitle')}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {t('faq.helpBody')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    to="/rescue"
                    className="min-h-[42px] px-3.5 rounded-[10px] bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_0px_var(--shadow-color)] tactile-press inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold"
                  >
                    <LifeBuoy className="w-4 h-4 shrink-0" />
                    <span>{t('faq.helpRescueCta')}</span>
                  </Link>
                  <Link
                    to="/prep-studio"
                    className="min-h-[42px] px-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)] transition-colors inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold"
                  >
                    <FileStack className="w-4 h-4 shrink-0" />
                    <span>{t('faq.helpPrepCta')}</span>
                  </Link>
                </div>
              </div>
            </div>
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
              <Link
                to="/services"
                className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#111111] text-[#faf7f0] border-2 border-[#111111] shadow-[4px_4px_0px_0px_#111111] tactile-press inline-flex items-center gap-2 font-bold text-sm sm:text-base"
              >
                <span>{t('ctaBanner.primary', { count: totalCount })}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/service/indian-passport"
                className="min-h-[48px] px-6 py-3 rounded-[12px] bg-transparent hover:bg-[#111111]/10 active:bg-[#111111]/15 text-[#111111] border-2 border-[#111111] transition-colors inline-flex items-center gap-2 font-bold text-sm sm:text-base"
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
