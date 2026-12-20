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
              <span className="w-9 h-9 rounded-[10px] bg-[#6c4bff] border-2 border-white/20 inline-flex items-center justify-center">
                <Check className="w-5 h-5 text-[#ffd84d] stroke-[3]" />
              </span>
              <span className="font-display font-bold text-xl text-white">civicease</span>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#ffd84d] text-[#111111] rounded-[6px] -rotate-2">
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
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#ffd84d]">
              {t('footer.servicesHeading')}
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_QUICK_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    to={`/service/${slug}`}
                    className="text-[var(--footer-muted)] hover:text-[#ffd84d] transition-colors inline-block py-0.5 whitespace-nowrap"
                  >
                    {t(`footer.quickLinks.${slug}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-[#ffd84d] font-semibold hover:underline inline-block pt-1"
                >
                  {t('ctaBanner.primary', { count: CATALOG_INDEX.length })} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#ffd84d]">
              {t('footer.resourcesHeading')}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--footer-muted)]">
              <li>
                <Link to="/services" className="hover:text-[#ffd84d] transition-colors inline-block py-0.5">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-[#ffd84d] transition-colors inline-block py-0.5">
                  {t('nav.howItWorks')}
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-[#ffd84d] transition-colors inline-block py-0.5">
                  {t('nav.faq')}
                </Link>
              </li>
              <li>
                <Link to="/prep-studio" className="hover:text-[#ffd84d] transition-colors inline-block py-0.5">
                  {t('nav.prepStudio')}
                </Link>
              </li>
              <li>
                <Link to="/rescue" className="hover:text-[#ffd84d] transition-colors inline-block py-0.5">
                  {t('nav.rescue')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Elevora-inspired Display Wordmark */}
        <div className="border-t border-white/15 pt-6 pb-4 flex items-end justify-between gap-4">
          <div
            aria-hidden="true"
            className="font-display font-bold leading-[0.88] tracking-[-0.04em] text-[#6c4bff] select-none overflow-hidden"
            style={{ fontSize: 'clamp(3rem, 11.5vw, 8.75rem)' }}
          >
            civicease*
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            title={t('footer.backToTop')}
            className="min-h-[48px] min-w-[48px] shrink-0 rounded-[12px] bg-[#ffd84d] text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_0px_#000000] tactile-press inline-flex items-center justify-center cursor-pointer mb-1"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        <div className="pt-4 border-t border-white/15 space-y-2.5">
          <p className="text-xs text-[var(--footer-muted)]/85 leading-relaxed">
            {t('footer.privacyNote')}
            {!isOnline && <span> · {t('footer.offlineMode')}</span>}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[var(--footer-muted)]">
            <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
            <span>passportindia.gov.in • transport.telangana.gov.in • ts.meeseva.telangana.gov.in • telanganaepass.cgg.gov.in</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
