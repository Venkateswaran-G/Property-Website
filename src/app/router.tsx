import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { PublicLayout } from '@/layouts/PublicLayout';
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
const AshbourneManorExperiencePage = lazy(() =>
  import('@/pages/public/AshbourneManorExperiencePage').then((m) => ({
    default: m.AshbourneManorExperiencePage,
  }))
);
const ExperiencesPage = lazy(() =>
  import('@/pages/public/ExperiencesPage').then((m) => ({ default: m.ExperiencesPage }))
);
const DestinationsPage = lazy(() =>
  import('@/pages/public/DestinationsPage').then((m) => ({ default: m.DestinationsPage }))
);
const JournalPage = lazy(() =>
  import('@/pages/public/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const AboutPage = lazy(() =>
  import('@/pages/public/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/public/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LoginPage = lazy(() =>
  import('@/pages/public/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('@/pages/public/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<RouteLoader />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: ROUTES.villaExplore('ashbourne-manor-cotswolds'),
    element: withSuspense(<AshbourneManorExperiencePage />),
  },
  {
    element: <PublicLayout />,
    children: [
      { path: ROUTES.home, element: withSuspense(<HomePage />) },
      { path: ROUTES.villas, element: withSuspense(<VillasPage />) },
      { path: ROUTES.villaDetail(), element: withSuspense(<VillaDetailPage />) },
      { path: ROUTES.experiences, element: withSuspense(<ExperiencesPage />) },
      { path: ROUTES.destinations, element: withSuspense(<DestinationsPage />) },
      { path: ROUTES.journal, element: withSuspense(<JournalPage />) },
      { path: ROUTES.about, element: withSuspense(<AboutPage />) },
      { path: ROUTES.contact, element: withSuspense(<ContactPage />) },
      { path: ROUTES.login, element: withSuspense(<LoginPage />) },
      { path: ROUTES.register, element: withSuspense(<RegisterPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);
