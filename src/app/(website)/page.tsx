import type { Metadata } from 'next';
import Link from 'next/link';

import { ArticleCard } from '@/components/ArticleCard';
import { ArticleGrid } from '@/components/ArticleGrid';
import { BannerImage } from '@/components/BannerImage';
import { JsonLd } from '@/components/JsonLd';
import { StoryPile } from '@/components/StoryPile';
import { getFrontPage, getStories } from '@/lib/content';
import { site } from '@/lib/site';
import { websiteJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function FrontPage() {
  const [{ featured, rest }, stories] = await Promise.all([getFrontPage(), getStories(4)]);
  const [first, second, ...others] = rest;

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <h1 className="sr-only">{site.name}</h1>

      {featured && (
        <article className="group relative">
          <BannerImage image={featured.image} />
          <div className="shell grid">
            <div className="z-10 -mx-4 -mt-24 max-w-3xl bg-accent p-6 text-on-accent sm:mx-0 sm:-mt-40 sm:w-full sm:p-10">
              <p className="font-medium">Eksklusivt · {featured.category.title}</p>
              <h2 className="mt-2 text-[clamp(2.5rem,6vw,4.5rem)] headline">
                <Link
                  href={`/artikler/${featured.slug}`}
                  className="decoration-4 underline-offset-8 group-hover:underline after:absolute after:inset-0"
                >
                  {featured.bannerTitle || featured.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-snug sm:text-xl">{featured.summary}</p>
            </div>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="siste" className="shell py-16 lg:py-20">
          <h2 id="siste" className="mb-8 text-3xl headline">
            Siste artikler
          </h2>
          <div className="mb-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {[first, second].filter(Boolean).map((article) => (
              <ArticleCard key={article.slug} article={article} size="large" headingLevel="h3" />
            ))}
          </div>
          <ArticleGrid articles={others} headingLevel="h3" />
        </section>
      )}

      {stories.length > 0 && (
        <section aria-labelledby="fortellinger" className="bg-night text-white">
          <div className="shell grid gap-10 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
            <div>
              <h2 id="fortellinger" className="font-serif text-5xl leading-none font-semibold">
                Fortellinger
              </h2>
              <p className="mt-5 max-w-sm text-lg leading-snug text-dusk">
                Noveller, romaner og dikt du kan lese her. Jo tykkere rygg, jo lengre fortelling.
              </p>
              <Link
                href="/fortellinger"
                className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:no-underline"
              >
                Se hele samlingen
              </Link>
            </div>
            <StoryPile stories={stories} headingLevel="h3" />
          </div>
        </section>
      )}
    </>
  );
}
