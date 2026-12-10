import { Outlet, Link, useLocation } from 'react-router-dom';
import { AurevaLogo } from '@/components/common/AurevaLogo';
import { ROUTES } from '@/constants/routes';

export function AdminLayout() {
  const { pathname } = useLocation();
  const portalLabel = pathname.includes('/admin/caretaker')
    ? 'Caretaker Portal'
    : pathname.includes('/admin/operations')
      ? 'Operations Admin'
      : pathname.includes('/admin/super')
        ? 'Super Admin'
        : 'Admin Console';

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE] text-[#241B13]">
      <header className="sticky top-0 z-40 border-b border-[#F4D9A0]/25 bg-[#5B4632] text-[#FAF6EE] shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={ROUTES.home} aria-label="AUREVA Home" className="inline-flex items-center">
            <AurevaLogo />
          </Link>
          <span className="rounded-full border border-[#F4D9A0]/35 bg-[#241B13]/40 px-3.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#F4D9A0]">
            {portalLabel}
          </span>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
