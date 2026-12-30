import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'surface' | 'dark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface TactileButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-sm tactile-press hover:brightness-95',
  secondary:
    'bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white border border-transparent tactile-shadow-sm tactile-press',
  accent:
    'bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border border-[var(--border-strong)] tactile-shadow-sm tactile-press hover:brightness-95',
  surface:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press hover:bg-[var(--bg-subtle)]',
  dark: 'bg-[#1d2b26] hover:bg-[#253831] text-[#f5f7f5] border border-transparent tactile-shadow-sm tactile-press',
  ghost:
    'bg-transparent text-[var(--text-primary)] border border-transparent hover:border-[var(--border-default)] hover:bg-[var(--bg-subtle)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-3.5 py-2 text-sm rounded-[10px]',
  md: 'min-h-[46px] px-5 py-2.5 text-[15px] rounded-[12px]',
  lg: 'min-h-[50px] px-6 py-3 text-base rounded-[12px]',
};

export function TactileButton({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}: TactileButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
