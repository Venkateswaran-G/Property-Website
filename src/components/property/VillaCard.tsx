import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Bath, Users, Compass } from 'lucide-react';
import type { Villa } from '@/types/property';
import { ROUTES } from '@/constants/routes';
import { formatCurrencyGbp } from '@/utils/format';
import { LuxuryImage } from '@/components/common/LuxuryImage';
import { Badge } from '@/components/ui/Badge';

export interface VillaCardProps {
  villa: Villa;
}

export function VillaCard({ villa }: VillaCardProps) {
  return (
    <article className="group flex flex-col border border-[#E7E3DA] bg-[#FFFFFF] transition-colors duration-300 hover:border-[#171916]/40">
      <Link to={ROUTES.villaDetail(villa.slug)} className="relative block overflow-hidden">
        <LuxuryImage
          src={villa.heroImage}
          alt={`${villa.name} in ${villa.location}`}
          aspectClassName="aspect-[16/11]"
          className="transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <Badge tone="charcoal">{villa.region}</Badge>
          {villa.hasWalkthrough && (
            <Badge tone="gold" className="gap-1">
              <Compass className="h-3 w-3" aria-hidden="true" />
              360° Walkthrough
            </Badge>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
              {villa.location} · {villa.propertyType}
            </p>
            <h3 className="mt-1.5 font-editorial text-2xl font-normal text-[#171916]">
              <Link
                to={ROUTES.villaDetail(villa.slug)}
                className="hover:text-[#C6A46A] transition-colors"
              >
                {villa.name}
              </Link>
            </h3>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#858B78]">From</p>
            <p className="font-editorial text-xl text-[#171916]">
              {formatCurrencyGbp(villa.nightlyRateGbp)}
              <span className="font-sans text-xs text-[#858B78]"> / night</span>
            </p>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#343832]">
          {villa.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#E7E3DA] pt-4 text-xs text-[#343832]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#858B78]" aria-hidden="true" />
            Up to {villa.maxGuests} guests
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-[#858B78]" aria-hidden="true" />
            {villa.bedrooms} bedrooms
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-[#858B78]" aria-hidden="true" />
            {villa.bathrooms} baths
          </span>
        </div>

        <div className="mt-6 pt-1">
          <Link
            to={ROUTES.villaDetail(villa.slug)}
            className="inline-flex w-full items-center justify-between border border-[#171916]/25 px-4 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#171916] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-[#F7F5EF]"
          >
            <span>View Villa</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
