import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { PageHead } from '@/components/common/PageHead';

export function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Page Not Found — AUREVA"
        description="The requested page could not be found."
        noIndex
      />
      <div className="mx-auto max-w-xl px-4 py-28 text-center">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C6A46A]">404</p>
        <h1 className="mt-3 font-editorial text-4xl text-[#171916] sm:text-5xl">
          Residence or Page Not Found
        </h1>
        <p className="mt-4 text-sm text-[#343832]">
          The page you are looking for may have moved. Return to our curated collection below.
        </p>
        <Link
          to={ROUTES.home}
          className="mt-8 inline-block bg-[#171916] px-7 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F5EF]"
        >
          Return Home
        </Link>
      </div>
    </>
  );
}
