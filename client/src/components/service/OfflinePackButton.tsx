import { useTranslation } from 'react-i18next';
import { CheckCircle2, Download } from 'lucide-react';
import { CATALOG_INDEX } from '../../data/catalog';
import { useOfflinePack } from '../../hooks/useOfflinePack';

interface OfflinePackButtonProps {
  align?: 'start' | 'end';
}

export function OfflinePackButton({ align = 'end' }: OfflinePackButtonProps) {
  const { t } = useTranslation();
  const { state, progress, notice, saveAllOffline } = useOfflinePack();
  const totalCount = CATALOG_INDEX.length;

  return (
    <div
      className={`flex flex-col gap-1.5 shrink-0 ${
        align === 'end' ? 'items-start lg:items-end' : 'items-start'
      }`}
    >
      <button
        type="button"
        disabled={state === 'saving'}
        onClick={() => void saveAllOffline()}
        className={`min-h-[44px] px-4 rounded-[12px] text-xs sm:text-sm font-bold tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 cursor-pointer transition-colors ${
          state === 'saved'
            ? 'bg-[var(--brand-accent)] text-[#111111]'
            : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--brand-primary)] hover:text-[#111111]'
        }`}
      >
        {state === 'saved' ? (
          <CheckCircle2 className="w-4 h-4 shrink-0" />
        ) : (
          <Download className="w-4 h-4 shrink-0" />
        )}
        <span>
          {state === 'saving'
            ? t('directory.offlinePackSaving', progress)
            : state === 'saved'
              ? t('directory.offlinePackSaved', { count: totalCount })
              : t('directory.offlinePackCta', { count: totalCount })}
        </span>
      </button>
      {notice && (
        <p
          role="status"
          className={`text-xs font-semibold text-[var(--status-danger)] max-w-xs ${
            align === 'end' ? 'lg:text-right' : ''
          }`}
        >
          {notice}
        </p>
      )}
    </div>
  );
}
