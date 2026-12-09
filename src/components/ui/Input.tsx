import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium tracking-[0.08em] uppercase text-[#343832]"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          className={cn(
            'w-full border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171916] placeholder:text-[#858B78] transition-colors',
            error
              ? 'border-red-700 focus:border-red-700'
              : 'border-[#E7E3DA] focus:border-[#171916]',
            className
          )}
          {...props}
        />
        {error && (
          <p role="alert" className="text-xs text-red-700">
            {error}
          </p>
        )}
        {!error && hint && <p className="text-xs text-[#858B78]">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
