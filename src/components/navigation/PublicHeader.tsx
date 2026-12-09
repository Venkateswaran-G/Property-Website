import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Villas', to: ROUTES.villas },
  { label: 'Destinations', to: ROUTES.destinations },
  { label: 'Experiences', to: ROUTES.experiences },
  { label: 'Journal', to: ROUTES.journal },
  { label: 'About', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
];

export function PublicHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === ROUTES.home;
  const transparentMode = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-colors duration-300',
        transparentMode
          ? 'bg-[#171916]/70 text-[#F7F5EF] backdrop-blur-md border-b border-[#FFFFFF]/10'
          : 'bg-[#F7F5EF]/95 text-[#171916] backdrop-blur-md border-b border-[#E7E3DA]'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.home} className="flex flex-col leading-none">
          <span className="font-editorial text-2xl tracking-[0.18em] uppercase">{BRAND.name}</span>
          <span
            className={cn(
              'mt-0.5 text-[10px] tracking-[0.22em] uppercase',
              transparentMode ? 'text-[#C6A46A]' : 'text-[#858B78]'
            )}
          >
            {BRAND.subtitle}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'text-xs font-medium tracking-[0.12em] uppercase transition-colors',
                  isActive
                    ? 'text-[#C6A46A]'
                    : transparentMode
                      ? 'text-[#F7F5EF]/90 hover:text-[#C6A46A]'
                      : 'text-[#343832] hover:text-[#171916]'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to={ROUTES.login}
            className={cn(
              'text-xs font-medium tracking-[0.12em] uppercase transition-colors',
              transparentMode
                ? 'text-[#F7F5EF] hover:text-[#C6A46A]'
                : 'text-[#171916] hover:text-[#C6A46A]'
            )}
          >
            Guest Sign In
          </Link>
          <Link
            to={ROUTES.villas}
            className={cn(
              'px-5 py-2.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors',
              transparentMode
                ? 'bg-[#C6A46A] text-[#171916] hover:bg-[#b89558]'
                : 'bg-[#171916] text-[#F7F5EF] hover:bg-[#343832]'
            )}
          >
            Book a Stay
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="p-2 lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E7E3DA] bg-[#F7F5EF] px-4 py-6 text-[#171916] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'border-b border-[#E7E3DA] pb-3 text-sm font-medium tracking-[0.1em] uppercase',
                    isActive ? 'text-[#C6A46A]' : 'text-[#171916]'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-3">
              <Link
                to={ROUTES.login}
                className="border border-[#171916]/30 px-5 py-3 text-center text-xs font-medium tracking-[0.12em] uppercase text-[#171916]"
              >
                Guest Sign In
              </Link>
              <Link
                to={ROUTES.villas}
                className="bg-[#171916] px-5 py-3 text-center text-xs font-medium tracking-[0.12em] uppercase text-[#F7F5EF]"
              >
                Explore the Collection
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
