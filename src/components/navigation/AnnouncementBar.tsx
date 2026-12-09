import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export function AnnouncementBar() {
  return (
    <div className="border-b border-[#FFFFFF]/10 bg-[#171916] px-4 py-2.5 text-center text-xs text-[#F7F5EF]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="tracking-[0.14em] uppercase text-[#C6A46A]">
          2026 Private Collection
        </span>
        <span className="text-[#F7F5EF]/70">
          Direct-booking privileges now open across 18 curated UK estates.
        </span>
        <Link
          to={ROUTES.villas}
          className="inline-flex items-center gap-1 font-medium text-[#F7F5EF] underline decoration-[#C6A46A] underline-offset-4 hover:text-[#C6A46A] transition-colors"
        >
          View Residences <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
