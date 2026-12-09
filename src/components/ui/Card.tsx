import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'border border-[#E7E3DA] bg-[#FFFFFF] transition-colors duration-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
