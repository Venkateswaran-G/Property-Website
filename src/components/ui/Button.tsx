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
    'bg-[#171916] text-[#F7F5EF] hover:bg-[#343832] border border-[#171916] disabled:opacity-50',
  secondary:
    'bg-[#E7E3DA] text-[#171916] hover:bg-[#dad4c8] border border-[#E7E3DA] disabled:opacity-50',
  outline:
    'bg-transparent text-[#171916] border border-[#171916]/30 hover:border-[#171916] hover:bg-[#171916]/5 disabled:opacity-50',
  ghost:
    'bg-transparent text-[#171916] hover:bg-[#171916]/5 border border-transparent disabled:opacity-50',
  gold:
    'bg-[#C6A46A] text-[#171916] hover:bg-[#b89558] border border-[#C6A46A] font-medium disabled:opacity-50',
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
