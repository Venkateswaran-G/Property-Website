import { Link } from 'react-router-dom';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { AurevaLogo } from '@/components/common/AurevaLogo';

export function PublicFooter() {
  return (
    <footer className="border-t border-[#5B4632]/40 bg-[#241B13] text-[#FAF6EE]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to={ROUTES.home} aria-label={`${BRAND.name} Home`} className="inline-block">
              <AurevaLogo />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FAF6EE]/80">
              18 curated private estates across the United Kingdom.
            </p>
            <p className="mt-3 text-xs text-[#F4D9A0]/70">{BRAND.address}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#F4D9A0]">
              Collection
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#FAF6EE]/85">
              <li>
                <Link to={ROUTES.villas} className="hover:text-[#F4D9A0] transition-colors">
                  All Residences
                </Link>
              </li>
              <li>
                <Link to={ROUTES.experiences} className="hover:text-[#F4D9A0] transition-colors">
                  Curated Experiences
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#F4D9A0]">
              House &amp; Portals
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#FAF6EE]/85">
              <li>
                <Link to={ROUTES.login} className="hover:text-[#F4D9A0] transition-colors">
                  Guest Portal Sign In
                </Link>
              </li>
              <li>
                <Link to={ROUTES.register} className="hover:text-[#F4D9A0] transition-colors">
                  Request Membership
                </Link>
              </li>
              <li>
                <Link to={ROUTES.admin.dashboard} className="hover:text-[#F4D9A0] transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#F4D9A0]">
              Direct Desk
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#FAF6EE]/85">
              <li>{BRAND.email}</li>
              <li>{BRAND.phone}</li>
              <li className="pt-2 text-xs text-[#F4D9A0]/70">
                Concierge hours: Monday – Sunday, 08:00 – 21:00 GMT
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#5B4632]/50 pt-5 text-xs text-[#FAF6EE]/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.name} Private Villa Collection. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
