import { useTranslation } from 'react-i18next';
import { switchLanguage } from '../../i18n';

export function LangToggle() {
  const { i18n } = useTranslation();
  const current = i18n.language === 'te' ? 'te' : 'en';

  const setLang = (lng: 'en' | 'te') => {
    void switchLanguage(lng);
  };

  return (
    <div
      role="group"
      aria-label="Language toggle"
      className="inline-flex items-center rounded-[10px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-0.5 min-h-[44px]"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={current === 'en'}
        className={`min-h-[36px] px-2.5 rounded-[7px] text-xs font-bold transition-colors cursor-pointer ${
          current === 'en'
            ? 'bg-[var(--brand-primary)] text-[#111111]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('te')}
        aria-pressed={current === 'te'}
        className={`min-h-[36px] px-2.5 rounded-[7px] text-xs font-bold transition-colors cursor-pointer ${
          current === 'te'
            ? 'bg-[var(--brand-primary)] text-[#111111]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        తెలుగు
      </button>
    </div>
  );
}
