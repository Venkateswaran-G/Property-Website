import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Compass, Play, Quote, Sparkles, CheckCircle2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { BRAND } from '@/constants/brand';
import { useVillas } from '@/features/properties/useVillas';
import { CURATED_EXPERIENCES, JOURNAL_ARTICLES, TESTIMONIALS_DATA } from '@/data/editorial';
import { PageHead } from '@/components/common/PageHead';
import { LuxuryImage } from '@/components/common/LuxuryImage';
import { Reveal } from '@/components/common/Reveal';
import { VillaCard } from '@/components/property/VillaCard';
import { VillaSearchBar } from '@/components/property/VillaSearchBar';
import { Button } from '@/components/ui/Button';
import { WalkthroughPlayer } from '@/components/walkthrough/WalkthroughPlayer';
import { ASHBOURNE_MANOR_WALKTHROUGH } from '@/data/walkthroughs';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

type NewsletterFormValues = z.infer<typeof newsletterSchema>;

export function HomePage() {
  const { villas } = useVillas();
  const featuredVillas = villas.filter((v) => v.featured).slice(0, 4);
  const [walkthroughPreviewOpen, setWalkthroughPreviewOpen] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onNewsletterSubmit = async () => {
    setNewsletterSubscribed(true);
    reset();
  };

  return (
    <>
      <PageHead
        title="AUREVA — Private Villa Collection | Stay Beyond the Ordinary"
        description="Discover 18 curated luxury villas and private estates across the United Kingdom. Direct booking privileges, bespoke concierge, and first-person video walkthroughs."
        canonicalPath={ROUTES.home}
      />

      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative flex min-h-[88vh] items-end bg-[#171916] text-[#F7F5EF]">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=85"
          alt="Ashbourne Manor private Cotswold estate at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171916] via-[#171916]/45 to-[#171916]/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A46A]">
            United Kingdom · Private Collection of {BRAND.collectionSize} Residences
          </p>
          <h1 className="mt-4 max-w-3xl font-editorial text-4xl leading-[1.08] font-normal text-[#F7F5EF] sm:text-6xl lg:text-7xl">
            A Private World, Beyond the Ordinary.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F7F5EF]/85 sm:text-lg">
            Eighteen architectural sanctuaries across the Cotswolds, Cornwall, the Scottish
            Highlands, and Mayfair—prepared with private-estate discretion and tailored concierge
            care.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={ROUTES.villas}
              className="inline-flex items-center gap-2 bg-[#C6A46A] px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#171916] transition-colors hover:bg-[#b89558]"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.about}
              className="inline-flex items-center gap-2 border border-[#F7F5EF]/40 bg-[#171916]/35 px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#F7F5EF] backdrop-blur-xs transition-colors hover:border-[#F7F5EF] hover:bg-[#171916]/60"
            >
              Discover AUREVA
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
      <section className="bg-[#171916] py-20 text-[#F7F5EF] lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 border border-[#C6A46A]/40 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6A46A]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                First-Person Walkthrough
              </div>
              <h2 className="mt-5 font-editorial text-3xl leading-tight font-normal sm:text-5xl">
                Step Inside Every Suite Before You Arrive.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F7F5EF]/80">
                Static photographs rarely capture how an estate flows from morning orangery to
                garden terrace. AUREVA’s guided first-person video walkthrough lets you move
                naturally between rooms and floors at your own pace.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  variant="gold"
                  size="lg"
                  onClick={() => setWalkthroughPreviewOpen(true)}
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Walkthrough</span>
                </Button>
                <Link
                  to={ROUTES.villaDetail('ashbourne-manor-cotswolds')}
                  className="inline-flex items-center gap-2 border border-[#F7F5EF]/30 px-6 py-4 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
                >
                  Explore Ashbourne Manor
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative border border-[#343832] bg-[#343832]/30 p-3">
                <LuxuryImage
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                  alt="First-person walkthrough preview inside Ashbourne Manor drawing room"
                  aspectClassName="aspect-[16/10]"
                />
                <button
                  type="button"
                  onClick={() => setWalkthroughPreviewOpen(true)}
                  aria-label="Open interactive walkthrough preview"
                  className="absolute inset-0 flex items-center justify-center bg-[#171916]/25 transition-colors hover:bg-[#171916]/45 cursor-pointer"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A46A] bg-[#171916]/85 text-[#C6A46A]">
                    <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
                  </span>
                </button>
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
              <article className="group flex h-full flex-col border border-[#E7E3DA] bg-[#FFFFFF]">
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

      {/* 6. Brand Story */}
      <section className="border-y border-[#E7E3DA] bg-[#E7E3DA]/45 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <LuxuryImage
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                alt="Architectural detail of an AUREVA British country estate"
                aspectClassName="aspect-[4/5]"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <Reveal delay={0.08}>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
                The AUREVA Standard
              </p>
              <h2 className="mt-3 font-editorial text-3xl leading-tight font-normal text-[#171916] sm:text-5xl">
                Curated by Architects. Managed with Private-House Discretion.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#343832]">
                Unlike open marketplaces, AUREVA represents eighteen residences we inspect,
                prepare, and steward ourselves. From hotel-grade linen logistics to dedicated estate
                managers, every stay combines the warmth of a private home with effortless
                operational precision.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#171916]/15 pt-8">
                <div>
                  <p className="font-editorial text-3xl text-[#171916] sm:text-4xl">18</p>
                  <p className="mt-1 text-xs tracking-[0.1em] uppercase text-[#343832]">
                    UK Estates
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl text-[#171916] sm:text-4xl">24/7</p>
                  <p className="mt-1 text-xs tracking-[0.1em] uppercase text-[#343832]">
                    Mayfair Concierge
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl text-[#171916] sm:text-4xl">0%</p>
                  <p className="mt-1 text-xs tracking-[0.1em] uppercase text-[#343832]">
                    Direct Booking Fee
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  to={ROUTES.about}
                  className="inline-flex items-center gap-2 border border-[#171916] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#171916] hover:bg-[#171916] hover:text-[#F7F5EF] transition-colors"
                >
                  Read Our Philosophy
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Guest Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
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
              <blockquote className="flex h-full flex-col justify-between border border-[#E7E3DA] bg-[#FFFFFF] p-8">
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
      </section>

      {/* 8. Journal / Editorial Content */}
      <section className="border-t border-[#E7E3DA] bg-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E7E3DA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
                The AUREVA Journal
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-normal text-[#171916] sm:text-5xl">
                Architecture, Seasonality &amp; Craft
              </h2>
            </div>
            <Link
              to={ROUTES.journal}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171916] underline decoration-[#C6A46A] underline-offset-8 hover:text-[#C6A46A] transition-colors"
            >
              Read the Journal <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article key={article.id} className="group flex flex-col">
                <Link to={ROUTES.journal} className="block overflow-hidden">
                  <LuxuryImage
                    src={article.coverImage}
                    alt={article.title}
                    aspectClassName="aspect-[16/10]"
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <p className="mt-4 text-[11px] font-medium tracking-[0.14em] uppercase text-[#858B78]">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 font-editorial text-2xl text-[#171916] group-hover:text-[#C6A46A] transition-colors">
                  <Link to={ROUTES.journal}>{article.title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#343832]">{article.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter Subscription */}
      <section className="border-t border-[#E7E3DA] bg-[#F7F5EF] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Sparkles className="mx-auto h-5 w-5 text-[#C6A46A]" aria-hidden="true" />
          <h2 className="mt-4 font-editorial text-3xl font-normal text-[#171916] sm:text-4xl">
            Receive Private Seasonal Releases
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#343832]">
            Priority calendar access for festive weeks, new estate acquisitions, and seasonal
            editorial notes from our Mayfair desk.
          </p>

          {newsletterSubscribed ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 border border-[#858B78]/40 bg-[#FFFFFF] px-5 py-4 text-sm text-[#171916]">
              <CheckCircle2 className="h-4 w-4 text-[#C6A46A]" aria-hidden="true" />
              <span>Thank you. Your address has been added to our private dispatch.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onNewsletterSubmit)}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              noValidate
            >
              <div className="flex-1 text-left">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="your.name@domain.co.uk"
                  {...register('email')}
                  className="w-full border border-[#E7E3DA] bg-[#FFFFFF] px-4 py-3 text-sm text-[#171916] placeholder:text-[#858B78] focus:border-[#171916]"
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <Button type="submit" variant="primary" isLoading={isSubmitting}>
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </section>

      <WalkthroughPlayer
        graph={ASHBOURNE_MANOR_WALKTHROUGH}
        isOpen={walkthroughPreviewOpen}
        onClose={() => setWalkthroughPreviewOpen(false)}
      />
    </>
  );
}
