import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUp, Check } from 'lucide-react';
import { CATALOG_INDEX } from '../../data/catalog';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

const FOOTER_QUICK_SLUGS = [
  'indian-passport',
  'telangana-driving-licence',
  'telangana-income-certificate',
  'telangana-caste-certificate',
  'telangana-epass-scholarship',
  'pan-card',
] as const;

export function Footer() {
  const { t } = useTranslation();
  const isOnline = useOnlineStatus();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)] border-t-2 border-[var(--border-strong)] pt-14 pb-8 no-print">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand + Disclaimer */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-[10px] bg-[var(--brand-secondary)] border border-white/15 inline-flex items-center justify-center">
                <Check className="w-5 h-5 text-[var(--brand-primary)] stroke-[2.75]" />
              </span>
              <span className="font-display font-bold text-xl text-white">civicease</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[var(--brand-primary)] text-[var(--ink-on-primary)] rounded-[6px]">
                {t('nav.badge')}
              </span>
            </div>
            <p className="text-sm text-[var(--footer-muted)] max-w-md leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="p-3.5 rounded-[12px] bg-white/5 border border-white/15 text-xs text-[var(--footer-muted)] leading-relaxed">
              {t('footer.disclaimer')}
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
              {t('footer.servicesHeading')}
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_QUICK_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    to={`/service/${slug}`}
                    className="text-[var(--footer-muted)] hover:text-[var(--brand-primary)] transition-colors inline-block py-1"
                  >
                    {t(`footer.quickLinks.${slug}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-[var(--brand-primary)] font-semibold hover:underline inline-block pt-1"
                >
                  {t('ctaBanner.primary', { count: CATALOG_INDEX.length })} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
              {t('footer.resourcesHeading')}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--footer-muted)]">
              <li>
                <Link to="/services" className="hover:text-[var(--brand-primary)] transition-colors inline-block py-0.5">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-[var(--brand-primary)] transition-colors inline-block py-0.5">
                  {t('nav.howItWorks')}
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-[var(--brand-primary)] transition-colors inline-block py-0.5">
                  {t('nav.faq')}
                </Link>
              </li>
              <li>
                <Link to="/prep-studio" className="hover:text-[var(--brand-primary)] transition-colors inline-block py-0.5">
                  {t('nav.prepStudio')}
                </Link>
              </li>
              <li>
                <Link to="/rescue" className="hover:text-[var(--brand-primary)] transition-colors inline-block py-0.5">
                  {t('nav.rescue')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Civic Footer Wordmark & Back-to-Top */}
        <div className="border-t border-white/15 pt-6 pb-4 flex items-end justify-between gap-4">
          <div
            aria-hidden="true"
            className="font-display font-bold leading-[0.95] tracking-[-0.03em] text-[var(--brand-accent)]/80 select-none min-w-0 truncate"
            style={{ fontSize: 'clamp(1.75rem, 7vw, 4.5rem)' }}
          >
            civicease
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            title={t('footer.backToTop')}
            className="min-h-[44px] min-w-[44px] shrink-0 rounded-[10px] bg-[var(--brand-primary)] text-[#1a2420] border border-[#1a2420]/20 tactile-press inline-flex items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.25]" />
          </button>
        </div>

        <div className="pt-4 border-t border-white/15 space-y-2.5">
          <p className="text-xs text-[var(--footer-muted)] leading-relaxed">
            {t('footer.privacyNote')}
            {!isOnline && <span> · {t('footer.offlineMode')}</span>}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[var(--footer-muted)]">
            <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
            <span className="break-words">passportindia.gov.in • transport.telangana.gov.in • ts.meeseva.telangana.gov.in • telanganaepass.cgg.gov.in</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
