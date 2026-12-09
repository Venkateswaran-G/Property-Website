import type { ReactNode } from 'react';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="border border-[#E7E3DA] bg-[#FFFFFF] px-6 py-16 text-center">
      <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#858B78]">
        AUREVA Collection
      </p>
      <h3 className="mt-3 font-editorial text-2xl text-[#171916]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#343832]">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
