import type { Metadata } from 'next';

import { ArticleGrid } from '@/components/ArticleGrid';
import { SearchForm } from '@/components/SearchForm';
import { StoryPile } from '@/components/StoryPile';
import { search } from '@/lib/content';

export const metadata: Metadata = { title: 'Søk', robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: PageProps<'/sok'>) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? '';
  const { articles, stories } = await search(query);
  const count = articles.length + stories.length;

  return (
    <div className="shell py-12 sm:py-16">
      <h1 className="mb-6 text-5xl headline sm:text-6xl">Søk</h1>
      <div className="max-w-xl">
        <SearchForm id="sok-side" label="Søk i magasinet" query={query} />
      </div>
      <p role="status" className="mt-6 mb-12 text-lg">
        {!query && 'Søk etter tema, tittel eller navn på den som har skrevet.'}
        {query && count > 0 && `${count} treff på «${query}»`}
        {query && count === 0 && `Ingen treff på «${query}». Prøv færre eller andre ord.`}
      </p>
      {articles.length > 0 && (
        <section aria-labelledby="treff-artikler" className="mb-16">
          <h2 id="treff-artikler" className="mb-6 text-3xl headline">
            Artikler
          </h2>
          <ArticleGrid articles={articles} headingLevel="h3" />
        </section>
      )}
      {stories.length > 0 && (
        <section aria-labelledby="treff-fortellinger">
          <h2 id="treff-fortellinger" className="mb-6 font-serif text-3xl font-semibold">
            Fortellinger
          </h2>
          <StoryPile stories={stories} headingLevel="h3" />
        </section>
      )}
    </div>
  );
}
