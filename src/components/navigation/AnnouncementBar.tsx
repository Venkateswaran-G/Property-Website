import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export function AnnouncementBar() {
  return (
    <div className="border-b border-[#F4D9A0]/15 bg-[#241B13] px-4 py-2.5 text-center text-xs text-[#FAF6EE]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="font-medium tracking-[0.14em] uppercase text-[#F4D9A0]">
          2026 Private Collection
        </span>
        <span className="text-[#FAF6EE]/80">
          Direct-booking privileges now open across 18 curated UK estates.
        </span>
        <Link
          to={ROUTES.villas}
          className="inline-flex items-center gap-1 font-medium text-[#F4D9A0] underline decoration-[#C8792C] underline-offset-4 hover:text-[#C8792C] transition-colors"
        >
          View Residences <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
