import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CircleUserRound, Menu, X } from 'lucide-react';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';
import { AurevaLogo } from '@/components/common/AurevaLogo';
import { getGuestSession } from '@/services/api/auth.api';

const navLinks = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Villas', to: ROUTES.villas },
  { label: 'Experiences', to: ROUTES.experiences },
];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  return initials || 'U';
}

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guestSession, setGuestSession] = useState(() => getGuestSession());
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setGuestSession(getGuestSession());
  }, [pathname]);

  useEffect(() => {
    const refreshSession = () => setGuestSession(getGuestSession());
    window.addEventListener('aureva-guest-session-changed', refreshSession);
    return () => window.removeEventListener('aureva-guest-session-changed', refreshSession);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#F4D9A0]/25 bg-[#5B4632] text-[#FAF6EE] shadow-sm transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.home} aria-label={`${BRAND.name} Home`}>
          <AurevaLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'text-xs font-medium tracking-[0.12em] uppercase transition-colors',
                  isActive ? 'text-[#F4D9A0]' : 'text-[#FAF6EE]/90 hover:text-[#F4D9A0]'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {guestSession ? (
            <Link
              to={ROUTES.guest.profile}
              aria-label={`View profile for ${guestSession.user.full_name}`}
              title={`${guestSession.user.full_name} (${guestSession.user.email})`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4D9A0] text-xs font-semibold text-[#241B13] transition-opacity hover:opacity-85"
            >
              {initialsOf(guestSession.user.full_name)}
            </Link>
          ) : (
            <Link
              to={ROUTES.login}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF6EE] transition-colors hover:text-[#F4D9A0]"
            >
              <CircleUserRound className="h-5 w-5" aria-hidden="true" />
              Sign In
            </Link>
          )}
          <Link
            to={ROUTES.villas}
            className="bg-[#C8792C] px-5 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#FAF6EE] transition-colors hover:bg-[#F4D9A0] hover:text-[#241B13]"
          >
            Book a Stay
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-lg touch-manipulation select-none lg:hidden cursor-pointer active:bg-[#FAF6EE]/10"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-[#EAE0D0] bg-[#FAF6EE] px-4 py-6 text-[#241B13] lg:hidden">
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
              {guestSession ? (
                <Link
                  to={ROUTES.guest.profile}
                  className="flex items-center gap-3 rounded-xl border border-[#EAE0D0] bg-white px-4 py-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4D9A0] text-sm font-semibold text-[#241B13]">
                    {initialsOf(guestSession.user.full_name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-[#171916]">
                      {guestSession.user.full_name}
                    </span>
                    <span className="block truncate text-xs text-[#5B4632]">{guestSession.user.email}</span>
                  </span>
                </Link>
              ) : (
                <Link
                  to={ROUTES.login}
                  className="inline-flex items-center justify-center gap-2 border border-[#171916]/30 px-5 py-3 text-center text-xs font-medium tracking-[0.12em] uppercase text-[#171916]"
                >
                  <CircleUserRound className="h-5 w-5" aria-hidden="true" />
                  Sign In
                </Link>
              )}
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
