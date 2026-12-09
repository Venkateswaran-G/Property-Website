import { Link } from 'react-router-dom';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';

export function PublicFooter() {
  return (
    <footer className="border-t border-[#343832] bg-[#171916] text-[#F7F5EF]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to={ROUTES.home} className="inline-block">
              <span className="font-editorial text-3xl tracking-[0.18em] uppercase text-[#F7F5EF]">
                {BRAND.name}
              </span>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-[#C6A46A]">
                {BRAND.subtitle}
              </p>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F7F5EF]/75">
              A curated portfolio of 18 architectural residences and private estates across the
              United Kingdom. Managed with discretion, bespoke concierge care, and direct-booking
              privileges.
            </p>
            <p className="mt-6 text-xs text-[#858B78]">{BRAND.address}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#C6A46A]">
              Collection
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F5EF]/80">
              <li>
                <Link to={ROUTES.villas} className="hover:text-[#C6A46A] transition-colors">
                  All Residences
                </Link>
              </li>
              <li>
                <Link to={ROUTES.destinations} className="hover:text-[#C6A46A] transition-colors">
                  UK Destinations
                </Link>
              </li>
              <li>
                <Link to={ROUTES.experiences} className="hover:text-[#C6A46A] transition-colors">
                  Curated Experiences
                </Link>
              </li>
              <li>
                <Link to={ROUTES.journal} className="hover:text-[#C6A46A] transition-colors">
                  The Journal
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#C6A46A]">
              House &amp; Portals
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F5EF]/80">
              <li>
                <Link to={ROUTES.about} className="hover:text-[#C6A46A] transition-colors">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link to={ROUTES.contact} className="hover:text-[#C6A46A] transition-colors">
                  Private Concierge
                </Link>
              </li>
              <li>
                <Link to={ROUTES.login} className="hover:text-[#C6A46A] transition-colors">
                  Guest Portal Sign In
                </Link>
              </li>
              <li>
                <Link to={ROUTES.register} className="hover:text-[#C6A46A] transition-colors">
                  Request Membership
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#C6A46A]">
              Direct Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F5EF]/80">
              <li>{BRAND.email}</li>
              <li>{BRAND.phone}</li>
              <li className="pt-2 text-xs text-[#858B78]">
                Concierge hours: Monday – Sunday, 08:00 – 21:00 GMT
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#343832] pt-8 text-xs text-[#858B78] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.name} Private Villa Collection. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase text-[#C6A46A]">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
