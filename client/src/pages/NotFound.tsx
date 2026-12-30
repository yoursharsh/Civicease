import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <div className="inline-block px-3.5 py-1 rounded-full bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-strong)] font-display font-bold text-xs">
        404
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
        {t('notFound.title')}
      </h1>
      <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
        {t('notFound.body')}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[10px] bg-[var(--brand-secondary)] text-white tactile-border tactile-shadow-sm tactile-press font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('notFound.seeAllServices')}</span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press font-semibold text-sm"
        >
          {t('notFound.backHome')}
        </Link>
      </div>
    </div>
  );
}
