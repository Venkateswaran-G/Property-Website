import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Play, Quote } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { BRAND } from '@/constants/brand';
import { useVillas } from '@/features/properties/useVillas';
import { CURATED_EXPERIENCES, TESTIMONIALS_DATA } from '@/data/editorial';
import { PageHead } from '@/components/common/PageHead';
import { LuxuryImage } from '@/components/common/LuxuryImage';
import { Reveal } from '@/components/common/Reveal';
import { VillaCard } from '@/components/property/VillaCard';
import { VillaSearchBar } from '@/components/property/VillaSearchBar';

export function HomePage() {
  const { villas } = useVillas();
  const featuredVillas = villas.filter((v) => v.featured).slice(0, 4);

  return (
    <>
      <PageHead
        title="AUREVA — Private Villa Collection | Stay Beyond the Ordinary"
        description="Discover 18 curated luxury villas and private estates across the United Kingdom. Direct booking privileges, bespoke concierge, and first-person video walkthroughs."
        canonicalPath={ROUTES.home}
      />

      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative flex min-h-[88vh] items-end bg-[#241B13] text-[#FAF6EE]">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=85"
          alt="Ashbourne Manor private Cotswold estate at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241B13] via-[#5B4632]/50 to-[#241B13]/35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#F4D9A0]">
            United Kingdom · Private Collection of {BRAND.collectionSize} Residences
          </p>
          <h1 className="mt-4 max-w-3xl font-editorial text-4xl leading-[1.08] font-normal text-[#F4D9A0] sm:text-6xl lg:text-7xl">
            A Private World, Beyond the Ordinary.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF6EE]/90 sm:text-lg">
            Eighteen architectural sanctuaries across the Cotswolds, Cornwall, the Scottish
            Highlands, and Mayfair—prepared with private-estate discretion and tailored concierge
            care.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={ROUTES.villas}
              className="inline-flex items-center gap-2 bg-[#C8792C] px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF6EE] transition-colors hover:bg-[#F4D9A0] hover:text-[#241B13]"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Villa Discovery / Search Section */}
      <section className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillaSearchBar />
      </section>

      {/* 3. Featured Villa Collection */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E7E3DA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
                The Collection
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-normal text-[#171916] sm:text-5xl">
                Featured Private Residences
              </h2>
            </div>
            <Link
              to={ROUTES.villas}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171916] underline decoration-[#C6A46A] underline-offset-8 hover:text-[#C6A46A] transition-colors"
            >
              View All Residences <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {featuredVillas.map((villa, idx) => (
            <Reveal key={villa.id} delay={idx * 0.06}>
              <VillaCard villa={villa} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Interactive Video Walkthrough Introduction */}
      <section className="bg-[#5B4632] py-20 text-[#FAF6EE] lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 border border-[#F4D9A0]/45 bg-[#241B13]/35 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F4D9A0]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Real-Time 3D Walkthrough
              </div>
              <h2 className="mt-5 font-editorial text-3xl leading-tight font-normal text-[#F4D9A0] sm:text-5xl">
                Step Inside Every Suite Before You Arrive.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#FAF6EE]/90">
                Static photographs rarely capture how an estate flows from morning orangery to
                garden terrace. AUREVA’s real-time 3D villa exploration lets you walk naturally
                between rooms and floors at your own pace.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={ROUTES.villaDetail('ashbourne-manor-cotswolds')}
                  className="inline-flex items-center gap-2 bg-[#C8792C] px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF6EE] transition-colors hover:bg-[#F4D9A0] hover:text-[#241B13]"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Ashbourne in 3D</span>
                </Link>
                <Link
                  to={ROUTES.villaDetail('ashbourne-manor-cotswolds')}
                  className="inline-flex items-center gap-2 border border-[#F4D9A0]/45 px-6 py-4 text-xs font-medium tracking-[0.12em] uppercase text-[#F4D9A0] hover:bg-[#241B13]/40 transition-colors"
                >
                  View Villa Details
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-[#F4D9A0]/30 bg-[#241B13]/40 p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#241B13]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                    className="h-full w-full object-cover"
                  >
                    <source
                      src="https://videos.pexels.com/video-files/7578552/7578552-uhd_2560_1440_30fps.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
                <Link
                  to={ROUTES.villaDetail('ashbourne-manor-cotswolds')}
                  aria-label="Launch Ashbourne Manor 3D exploration"
                  className="absolute inset-0 flex items-center justify-center bg-[#241B13]/20 transition-colors hover:bg-[#241B13]/40"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F4D9A0] bg-[#241B13]/85 text-[#F4D9A0] shadow-lg transition-transform duration-300 hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Curated Experiences */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E7E3DA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
                Bespoke Concierge
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-normal text-[#171916] sm:text-5xl">
                Curated Experiences
              </h2>
            </div>
            <Link
              to={ROUTES.experiences}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171916] underline decoration-[#C6A46A] underline-offset-8 hover:text-[#C6A46A] transition-colors"
            >
              All Experiences <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {CURATED_EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] shadow-[0_10px_30px_-10px_rgba(36,27,19,0.12)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#5B4632] hover:shadow-[0_22px_45px_-12px_rgba(36,27,19,0.22)]">
                <LuxuryImage
                  src={exp.image}
                  alt={exp.title}
                  aspectClassName="aspect-[4/5]"
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
                    {exp.category} · {exp.duration}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl text-[#171916]">{exp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343832]">{exp.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Guest Testimonials */}
      <section className="border-t border-[#E0D4BE] bg-[#EFE7D8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
                Guest Reflections
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-normal text-[#171916] sm:text-5xl">
                Words from Recent Stays
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#E0D4BE] bg-[#FFFFFF] p-8 shadow-[0_10px_30px_-10px_rgba(36,27,19,0.12)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(36,27,19,0.18)]">
                  <div>
                    <Quote className="h-5 w-5 text-[#C6A46A]" aria-hidden="true" />
                    <p className="mt-5 font-editorial text-2xl leading-snug text-[#171916]">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="mt-8 border-t border-[#E7E3DA] pt-4 text-xs text-[#343832]">
                    <p className="font-medium tracking-[0.06em] uppercase text-[#171916]">
                      {item.guestName}
                    </p>
                    <p className="mt-1 text-[#858B78]">
                      {item.villaName} · {item.origin}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
