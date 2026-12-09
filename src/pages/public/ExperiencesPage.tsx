import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { CURATED_EXPERIENCES } from '@/data/editorial';
import { PageHead } from '@/components/common/PageHead';
import { LuxuryImage } from '@/components/common/LuxuryImage';

export function ExperiencesPage() {
  return (
    <>
      <PageHead
        title="Curated Experiences — AUREVA"
        description="Private chefs, skippered coastal charters, Highland ghillie excursions, and in-villa wellness tailored by AUREVA concierge."
        canonicalPath={ROUTES.experiences}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          {CURATED_EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="group overflow-hidden rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] shadow-[0_10px_30px_-10px_rgba(36,27,19,0.12)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#5B4632] hover:shadow-[0_22px_45px_-12px_rgba(36,27,19,0.22)]"
            >
              <LuxuryImage src={exp.image} alt={exp.title} aspectClassName="aspect-[16/10]" />
              <div className="p-8">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
                  {exp.category} · {exp.region} · {exp.duration}
                </p>
                <h2 className="mt-2 font-editorial text-3xl text-[#171916]">{exp.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#343832]">{exp.description}</p>
                <Link
                  to={ROUTES.contact}
                  className="mt-6 inline-block border border-[#171916]/30 px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#171916] hover:border-[#171916] hover:bg-[#171916] hover:text-[#F7F5EF] transition-colors"
                >
                  Enquire with Concierge
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
