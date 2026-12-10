import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { RouteLoader } from '@/components/common/RouteLoader';

const HomePage = lazy(() =>
  import('@/pages/public/HomePage').then((m) => ({ default: m.HomePage }))
);
const VillasPage = lazy(() =>
  import('@/pages/public/VillasPage').then((m) => ({ default: m.VillasPage }))
);
const VillaDetailPage = lazy(() =>
  import('@/pages/public/VillaDetailPage').then((m) => ({ default: m.VillaDetailPage }))
);
const ExperiencesPage = lazy(() =>
  import('@/pages/public/ExperiencesPage').then((m) => ({ default: m.ExperiencesPage }))
);
const LoginPage = lazy(() =>
  import('@/pages/public/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('@/pages/public/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const AdminPage = lazy(() =>
  import('@/pages/admin/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const OperationsAdminPage = lazy(() =>
  import('@/pages/admin/OperationsAdminPage').then((m) => ({ default: m.OperationsAdminPage }))
);
const SuperAdminPage = lazy(() =>
  import('@/pages/admin/SuperAdminPage').then((m) => ({ default: m.SuperAdminPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<RouteLoader />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: ROUTES.home, element: withSuspense(<HomePage />) },
      { path: ROUTES.villas, element: withSuspense(<VillasPage />) },
      { path: ROUTES.villaDetail(), element: withSuspense(<VillaDetailPage />) },
      { path: ROUTES.experiences, element: withSuspense(<ExperiencesPage />) },
      { path: ROUTES.login, element: withSuspense(<LoginPage />) },
      { path: ROUTES.register, element: withSuspense(<RegisterPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      { path: ROUTES.admin.dashboard, element: withSuspense(<AdminPage />) },
      { path: '/admin/operations', element: withSuspense(<OperationsAdminPage />) },
      { path: '/admin/super', element: withSuspense(<SuperAdminPage />) },
    ],
  },
]);
