import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { PublicHeader } from '@/components/navigation/PublicHeader';
import { PublicFooter } from '@/components/navigation/PublicFooter';
import { ToastNotification } from '@/components/common/ToastNotification';

const SCROLL_STORAGE_KEY = 'aureva_scroll_positions';

function readScrollMap(): Record<string, number> {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveScrollPosition(routeKey: string, y: number) {
  try {
    const map = readScrollMap();
    map[routeKey] = y;
    sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function PublicLayout() {
  const { pathname, search } = useLocation();
  const navigationType = useNavigationType();
  const currentRouteKey = `${pathname}${search}`;
  const prevRouteKeyRef = useRef<string>(currentRouteKey);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Continuously record scroll position for the active route
  useEffect(() => {
    const onScroll = () => {
      saveScrollPosition(currentRouteKey, window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      saveScrollPosition(currentRouteKey, window.scrollY);
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentRouteKey]);

  // Restore scroll position on Back/POP navigation; scroll to top on forward PUSH navigation
  useEffect(() => {
    if (prevRouteKeyRef.current === currentRouteKey) return;
    prevRouteKeyRef.current = currentRouteKey;

    if (navigationType === 'POP') {
      const savedY = readScrollMap()[currentRouteKey] ?? 0;
      const restore = () => {
        window.scrollTo({ top: savedY, left: 0, behavior: 'instant' });
      };
      window.requestAnimationFrame(restore);
      const timer = window.setTimeout(restore, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [currentRouteKey, navigationType]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE] text-[#241B13]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#5B4632] focus:px-4 focus:py-2 focus:text-xs focus:text-[#F4D9A0]"
      >
        Skip to content
      </a>
      <PublicHeader />
      <ToastNotification />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
