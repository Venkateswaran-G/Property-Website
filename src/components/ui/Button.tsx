import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#5B4632] text-[#FAF6EE] hover:bg-[#A85E1A] hover:text-[#241B13] border border-[#5B4632] hover:border-[#C8792C] disabled:opacity-50',
  secondary:
    'bg-[#EAE0D0] text-[#241B13] hover:bg-[#ddd0bc] border border-[#EAE0D0] disabled:opacity-50',
  outline:
    'bg-transparent text-[#241B13] border border-[#5B4632]/40 hover:border-[#5B4632] hover:bg-[#5B4632]/8 disabled:opacity-50',
  ghost:
    'bg-transparent text-[#241B13] hover:bg-[#5B4632]/8 border border-transparent disabled:opacity-50',
  gold:
    'bg-[#F4D9A0] text-[#241B13] hover:bg-[#A85E1A] hover:text-[#FAF6EE] border border-[#F4D9A0] hover:border-[#C8792C] font-medium disabled:opacity-50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.08em] uppercase',
  md: 'px-6 py-3 text-sm tracking-[0.06em] uppercase',
  lg: 'px-8 py-4 text-sm tracking-[0.08em] uppercase',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  disabled,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
