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

      <section className="border-b border-[#E7E3DA] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
            Bespoke Concierge
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-normal text-[#171916] sm:text-6xl">
            Curated Experiences
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#343832]">
            Every AUREVA stay is accompanied by discreet access to Britain’s finest private chefs,
            skippers, estate guides, and holistic practitioners.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          {CURATED_EXPERIENCES.map((exp) => (
            <article key={exp.id} className="border border-[#E7E3DA] bg-[#FFFFFF]">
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
