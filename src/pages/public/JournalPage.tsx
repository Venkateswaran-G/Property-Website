import { ROUTES } from '@/constants/routes';
import { JOURNAL_ARTICLES } from '@/data/editorial';
import { formatDateDdMmYyyy } from '@/utils/date';
import { PageHead } from '@/components/common/PageHead';
import { LuxuryImage } from '@/components/common/LuxuryImage';

export function JournalPage() {
  return (
    <>
      <PageHead
        title="The Journal — AUREVA"
        description="Editorial essays on British architecture, seasonal gastronomy, and private hospitality."
        canonicalPath={ROUTES.journal}
      />

      <section className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {JOURNAL_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="border-b border-[#E7E3DA] pb-16 last:border-b-0 last:pb-0"
          >
            <LuxuryImage
              src={article.coverImage}
              alt={article.title}
              aspectClassName="aspect-[16/9]"
            />
            <p className="mt-6 text-xs font-medium tracking-[0.14em] uppercase text-[#858B78]">
              {article.category} · {formatDateDdMmYyyy(article.publishedAt)} · {article.readTime}
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-[#171916] sm:text-4xl">
              {article.title}
            </h2>
            <p className="mt-2 text-xs text-[#858B78]">By {article.author}</p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#343832]">
              {article.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
