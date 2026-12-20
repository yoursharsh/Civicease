import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, FileStack, LifeBuoy, Menu, X } from 'lucide-react';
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
  const location = useLocation();
  const navigate = useNavigate();
  const isServicesActive = location.pathname === '/services';
  const isPrepActive = location.pathname === '/prep-studio';
  const isRescueActive = location.pathname === '/rescue';

  const jumpToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--border-strong)] bg-[var(--nav-bg)] backdrop-blur-md no-print">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-9 h-9 rounded-[10px] bg-[var(--brand-secondary)] border-2 border-[#111111] shadow-[2px_2px_0px_0px_#111111] inline-flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 text-[var(--brand-primary)] stroke-[3]" />
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-[var(--text-primary)]">
            civicease
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[var(--brand-primary)] text-[#111111] border-[1.5px] border-[#111111] rounded-[6px] -rotate-2">
            {t('nav.badge')}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1.5">
          <Link
            to="/services"
            aria-current={isServicesActive ? 'page' : undefined}
            className={`min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold inline-flex items-center transition-colors ${
              isServicesActive
                ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_0px_#111111]'
                : 'text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-[#111111] border-2 border-transparent hover:border-[#111111]'
            }`}
          >
            {t('nav.services')}
          </Link>
          <button
            type="button"
            onClick={() => jumpToSection('how-it-works')}
            className="min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-[#111111] border-2 border-transparent hover:border-[#111111] transition-colors cursor-pointer"
          >
            {t('nav.howItWorks')}
          </button>
          <button
            type="button"
            onClick={() => jumpToSection('faq')}
            className="min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-[#111111] border-2 border-transparent hover:border-[#111111] transition-colors cursor-pointer"
          >
            {t('nav.faq')}
          </button>
          <Link
            to="/prep-studio"
            aria-current={isPrepActive ? 'page' : undefined}
            className={`min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold inline-flex items-center gap-1.5 tactile-press transition-colors ${
              isPrepActive
                ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_0px_#111111]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <FileStack className="w-4 h-4" />
            {t('nav.prepStudio')}
          </Link>
          <Link
            to="/rescue"
            aria-current={isRescueActive ? 'page' : undefined}
            className={`min-h-[44px] px-3.5 rounded-[10px] text-sm font-semibold inline-flex items-center gap-1.5 tactile-press transition-colors ${
              isRescueActive
                ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_0px_#111111]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
            }`}
          >
            <LifeBuoy
              className={`w-4 h-4 ${isRescueActive ? 'text-[#111111]' : 'text-[var(--brand-secondary)]'}`}
            />
            {t('nav.rescue')}
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t('nav.menu')}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-4 space-y-2 scroll-contain">
          <Link
            to="/services"
            aria-current={isServicesActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={`w-full min-h-[44px] px-4 rounded-[10px] flex items-center font-semibold ${
              isServicesActive
                ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111]'
                : 'hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {t('nav.services')}
          </Link>
          <button
            type="button"
            onClick={() => jumpToSection('how-it-works')}
            className="w-full min-h-[44px] px-4 rounded-[10px] text-left font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            {t('nav.howItWorks')}
          </button>
          <button
            type="button"
            onClick={() => jumpToSection('faq')}
            className="w-full min-h-[44px] px-4 rounded-[10px] text-left font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            {t('nav.faq')}
          </button>
          <Link
            to="/prep-studio"
            aria-current={isPrepActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={`w-full min-h-[44px] px-4 rounded-[10px] flex items-center gap-2 font-semibold ${
              isPrepActive
                ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border'
            }`}
          >
            <FileStack className="w-4 h-4" />
            {t('nav.prepStudio')}
          </Link>
          <Link
            to="/rescue"
            aria-current={isRescueActive ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
            className={`w-full min-h-[44px] px-4 rounded-[10px] flex items-center gap-2 font-semibold ${
              isRescueActive
                ? 'bg-[var(--brand-primary)] text-[#111111] border-2 border-[#111111]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] tactile-border'
            }`}
          >
            <LifeBuoy
              className={`w-4 h-4 ${isRescueActive ? 'text-[#111111]' : 'text-[var(--brand-secondary)]'}`}
            />
            {t('nav.rescue')}
          </Link>
        </div>
      )}
    </header>
  );
}
