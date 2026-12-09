import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';
import { LuxuryImage } from '@/components/common/LuxuryImage';

export function AboutPage() {
  return (
    <>
      <PageHead
        title="Our Philosophy — AUREVA"
        description="Learn how AUREVA curates, prepares, and stewards 18 private luxury villas across the United Kingdom."
        canonicalPath={ROUTES.about}
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <LuxuryImage
            src="https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1400&q=85"
            alt="AUREVA private estate grounds"
            aspectClassName="aspect-[4/3]"
          />
        </div>
        <div className="space-y-5 text-base leading-relaxed text-[#343832] lg:col-span-6">
          <h2 className="font-editorial text-3xl text-[#171916]">
            Eighteen Estates, One Uncompromising Standard
          </h2>
          <p>
            AUREVA was founded in Mayfair with a singular conviction: discerning travellers should
            never have to choose between the privacy of a country estate and the precision of a
            five-star hotel.
          </p>
          <p>
            Each of our eighteen residences is personally vetted for architectural merit, acoustic
            calm, and natural setting, then supported by our own housekeeping, linen, maintenance,
            and concierge teams.
          </p>
          <div className="pt-4">
            <Link
              to={ROUTES.villas}
              className="inline-block bg-[#171916] px-7 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F5EF] hover:bg-[#343832] transition-colors"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
