import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Theme } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useTranslation();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? t('nav.switchToLight') : t('nav.switchToDark')}
      title={isDark ? t('nav.switchToLight') : t('nav.switchToDark')}
      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press cursor-pointer"
    >
      {isDark ? <Sun className="w-4 h-4 text-[var(--brand-primary)]" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
