import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BadgeTone = 'stone' | 'charcoal' | 'gold' | 'sage';

const toneClasses: Record<BadgeTone, string> = {
  stone: 'bg-[#E7E3DA] text-[#171916]',
  charcoal: 'bg-[#171916] text-[#F7F5EF]',
  gold: 'bg-[#171916] text-[#C6A46A] border border-[#C6A46A]/40',
  sage: 'bg-[#858B78]/20 text-[#343832]',
};

export interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = 'stone', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] uppercase',
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
