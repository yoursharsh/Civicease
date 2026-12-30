import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, FileStack, LifeBuoy, Menu, Moon, Sun, X } from 'lucide-react';
import type { Theme } from '../../hooks/useTheme';
import { LangToggle } from '../ui/LangToggle';
import { ThemeToggle } from '../ui/ThemeToggle';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isServicesActive = location.pathname === '/services';
  const isPrepActive = location.pathname === '/prep-studio';
  const isRescueActive = location.pathname === '/rescue';
  const isDark = theme === 'dark';

  // Escape closes mobile menu and restores focus to the menu button
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const jumpToSection = (sectionId: string) => {
    setMobileOpen(false);
    const behavior: ScrollBehavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-default)] bg-[var(--nav-bg)] backdrop-blur-md no-print">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:min-h-[44px] focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:bg-[var(--brand-secondary)] focus:text-white focus:font-semibold focus:shadow-md"
      >
        {t('nav.skipToMain')}
      </a>

      <div className="max-w-[1180px] mx-auto px-3 sm:px-6 h-[68px] sm:h-[72px] flex items-center justify-between gap-2">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 sm:gap-2.5 group min-w-0 shrink"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[var(--brand-secondary)] border border-[var(--border-strong)] inline-flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--brand-primary)] stroke-[2.75]" />
          </span>
          <span className="font-display font-bold text-[15px] sm:text-lg tracking-tight text-[var(--text-primary)] truncate">
            civicease
          </span>
          <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border border-[var(--border-default)] rounded-[6px] shrink-0">
            {t('nav.badge')}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          <Link
            to="/services"
            aria-current={isServicesActive ? 'page' : undefined}
            className={`min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold inline-flex items-center transition-colors ${
              isServicesActive
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)]'
                : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent'
            }`}
          >
            {t('nav.services')}
          </Link>
          <button
            type="button"
            onClick={() => jumpToSection('how-it-works')}
            className="min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent transition-colors cursor-pointer"
          >
            {t('nav.howItWorks')}
          </button>
          <button
            type="button"
            onClick={() => jumpToSection('faq')}
            className="min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent transition-colors cursor-pointer"
          >
            {t('nav.faq')}
          </button>
          <Link
            to="/prep-studio"
            aria-current={isPrepActive ? 'page' : undefined}
            className={`min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold inline-flex items-center gap-1.5 tactile-press transition-colors ${
              isPrepActive
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <FileStack className="w-4 h-4 shrink-0" />
            {t('nav.prepStudio')}
          </Link>
          <Link
            to="/rescue"
            aria-current={isRescueActive ? 'page' : undefined}
            className={`min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold inline-flex items-center gap-1.5 tactile-press transition-colors ${
              isRescueActive
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <LifeBuoy
              className={`w-4 h-4 shrink-0 ${
                isRescueActive ? 'text-[var(--ink-on-primary)]' : 'text-[var(--accent-text)]'
              }`}
            />
            {t('nav.rescue')}
          </Link>
        </nav>

        {/* Right Controls (Theme toggle moves into mobile drawer below sm so 320px/360px never overflow) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LangToggle />
          <div className="hidden sm:inline-flex">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={t('nav.menu')}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          className="lg:hidden border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-3 sm:px-6 py-3.5 space-y-2 max-h-[calc(100dvh-68px)] overflow-y-auto scroll-contain shadow-md"
        >
          <Link
            to="/services"
            aria-current={isServicesActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={`w-full min-h-[44px] px-4 rounded-[10px] flex items-center font-semibold ${
              isServicesActive
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)]'
                : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {t('nav.services')}
          </Link>
          <button
            type="button"
            onClick={() => jumpToSection('how-it-works')}
            className="w-full min-h-[44px] px-4 rounded-[10px] text-left font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            {t('nav.howItWorks')}
          </button>
          <button
            type="button"
            onClick={() => jumpToSection('faq')}
            className="w-full min-h-[44px] px-4 rounded-[10px] text-left font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            {t('nav.faq')}
          </button>
          <Link
            to="/prep-studio"
            aria-current={isPrepActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={`w-full min-h-[44px] px-4 rounded-[10px] flex items-center gap-2 font-semibold ${
              isPrepActive
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border'
            }`}
          >
            <FileStack className="w-4 h-4 shrink-0" />
            {t('nav.prepStudio')}
          </Link>
          <Link
            to="/rescue"
            aria-current={isRescueActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={`w-full min-h-[44px] px-4 rounded-[10px] flex items-center gap-2 font-semibold ${
              isRescueActive
                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border'
            }`}
          >
            <LifeBuoy
              className={`w-4 h-4 shrink-0 ${
                isRescueActive ? 'text-[var(--ink-on-primary)]' : 'text-[var(--accent-text)]'
              }`}
            />
            {t('nav.rescue')}
          </Link>

          {/* Theme toggle inside mobile menu for < sm screens */}
          <div className="sm:hidden pt-2 mt-2 border-t border-[var(--border-default)]">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              className="w-full min-h-[44px] px-4 rounded-[10px] flex items-center justify-between gap-2 font-semibold text-[var(--text-primary)] bg-[var(--bg-page)] tactile-border cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-sm">
                {isDark ? (
                  <Sun className="w-4 h-4 text-[var(--brand-primary)]" />
                ) : (
                  <Moon className="w-4 h-4 text-[var(--accent-text)]" />
                )}
                <span>{isDark ? t('nav.switchToLight') : t('nav.switchToDark')}</span>
              </span>
              <span className="text-xs text-[var(--text-secondary)]">{t('nav.themeLabel')}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
