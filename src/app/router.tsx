import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { RouteLoader } from '@/components/common/RouteLoader';

const AshbourneManorExperiencePage = lazy(() =>
  import('@/pages/public/AshbourneManorExperiencePage').then((m) => ({
    default: m.AshbourneManorExperiencePage,
  }))
);

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<RouteLoader />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(<AshbourneManorExperiencePage />),
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
