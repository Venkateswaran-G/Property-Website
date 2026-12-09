import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { DESTINATIONS_DATA } from '@/data/editorial';
import { PageHead } from '@/components/common/PageHead';
import { LuxuryImage } from '@/components/common/LuxuryImage';

export function DestinationsPage() {
  return (
    <>
      <PageHead
        title="UK Destinations — AUREVA"
        description="Explore AUREVA’s private estates across the Cotswolds, Cornwall, the Scottish Highlands, and the Lake District."
        canonicalPath={ROUTES.destinations}
      />

      <section className="border-b border-[#E7E3DA] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
            United Kingdom
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-normal text-[#171916] sm:text-6xl">
            Destinations
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#343832]">
            From honey-limestone valleys in Oxfordshire to cantilevered Atlantic headlands, discover
            where our eighteen residences belong.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        {DESTINATIONS_DATA.map((dest) => (
          <article
            key={dest.id}
            className="grid items-center gap-8 border border-[#E7E3DA] bg-[#FFFFFF] p-6 lg:grid-cols-12 lg:p-8"
          >
            <div className="lg:col-span-6">
              <LuxuryImage src={dest.image} alt={dest.region} aspectClassName="aspect-[16/10]" />
            </div>
            <div className="lg:col-span-6 lg:pl-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
                {dest.villaCount} Private Residences
              </p>
              <h2 className="mt-2 font-editorial text-3xl text-[#171916] sm:text-4xl">
                {dest.region}
              </h2>
              <p className="mt-1 font-editorial text-xl italic text-[#343832]">{dest.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#343832]">{dest.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {dest.highlights.map((h) => (
                  <li
                    key={h}
                    className="border border-[#E7E3DA] bg-[#F7F5EF] px-3 py-1 text-xs text-[#343832]"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                to={`${ROUTES.villas}?region=${encodeURIComponent(dest.region)}`}
                className="mt-6 inline-flex items-center gap-2 bg-[#171916] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F5EF] hover:bg-[#343832] transition-colors"
              >
                <span>View {dest.region} Villas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
