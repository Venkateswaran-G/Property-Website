import { cn } from '@/utils/cn';

export interface AurevaLogoProps {
  className?: string;
}

export function AurevaLogo({ className }: AurevaLogoProps) {
  return (
    <span className={cn('inline-flex items-center leading-none select-none', className)}>
      <span className="flex flex-col items-center">
        <span className="font-editorial text-3xl font-bold tracking-[0.28em] uppercase text-[#FAF6EE] drop-shadow-[0_1px_4px_rgba(36,27,19,0.5)] sm:text-[32px]">
          AUREVA
        </span>
        <span className="mt-1 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-7 bg-gradient-to-r from-transparent to-[#F4D9A0]"
          />
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F4D9A0]">
            Luxury Villas
          </span>
          <span
            aria-hidden="true"
            className="h-[1.5px] w-7 bg-gradient-to-l from-transparent to-[#F4D9A0]"
          />
        </span>
      </span>
    </span>
  );
}
