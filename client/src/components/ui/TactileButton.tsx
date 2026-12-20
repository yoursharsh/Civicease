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
    'bg-[var(--brand-primary)] text-[#111111] tactile-border tactile-shadow-sm tactile-press',
  secondary:
    'bg-[var(--brand-secondary)] text-white tactile-border tactile-shadow-sm tactile-press',
  accent:
    'bg-[var(--brand-accent)] text-[#111111] tactile-border tactile-shadow-sm tactile-press',
  surface:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press',
  dark: 'bg-[#111111] text-[#faf7f0] border-2 border-[#111111] tactile-shadow-sm tactile-press',
  ghost:
    'bg-transparent text-[var(--text-primary)] border-2 border-transparent hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-3.5 py-2 text-sm rounded-[10px]',
  md: 'min-h-[48px] px-5 py-2.5 text-[15px] rounded-[12px]',
  lg: 'min-h-[52px] px-6 py-3 text-base rounded-[12px]',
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
