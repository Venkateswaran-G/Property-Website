import { Outlet } from 'react-router-dom';
import { AnnouncementBar } from '@/components/navigation/AnnouncementBar';
import { PublicHeader } from '@/components/navigation/PublicHeader';
import { PublicFooter } from '@/components/navigation/PublicFooter';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5EF] text-[#171916]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#171916] focus:px-4 focus:py-2 focus:text-xs focus:text-[#F7F5EF]"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <PublicHeader />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
