import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BadgeTone = 'stone' | 'charcoal' | 'gold' | 'sage';

const toneClasses: Record<BadgeTone, string> = {
  stone: 'bg-[#EAE0D0] text-[#241B13]',
  charcoal: 'bg-[#241B13] text-[#F4D9A0]',
  gold: 'bg-[#5B4632] text-[#F4D9A0] border border-[#F4D9A0]/40',
  sage: 'bg-[#C8792C]/15 text-[#5B4632]',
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
