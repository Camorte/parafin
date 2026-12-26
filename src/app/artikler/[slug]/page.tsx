import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArticleBody } from '@/components/ArticleBody';
import { ArticleGrid } from '@/components/ArticleGrid';
import { BannerImage } from '@/components/BannerImage';
import { JsonLd } from '@/components/JsonLd';
import { getArticle, getArticles, getRecommendedArticles } from '@/lib/content';
import { formatDate, readingMinutes } from '@/lib/format';
import { sharedOpenGraph } from '@/lib/site';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

type Props = PageProps<'/artikler/[slug]'>;

const roleLabels = {
  tekst: 'Tekst',
  foto: 'Foto',
  illustrasjon: 'Illustrasjon',
  redaktør: 'Redaktør',
};

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const path = `/artikler/${article.slug}`;
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      type: 'article',
      url: path,
      title: article.title,
      description: article.summary,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category.title,
      images: [
        {
          url: article.image.src,
          width: article.image.width,
          height: article.image.height,
          alt: article.image.alt,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const recommended = await getRecommendedArticles(article);
  const categoryPath = `/kategori/${article.category.slug}`;

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Forside', path: '/' },
          { name: article.category.title, path: categoryPath },
          { name: article.title, path: `/artikler/${article.slug}` },
        ])}
      />

      <article>
        <BannerImage image={article.image} />
        <div className="shell">
          <p className="mt-2 text-sm text-mute">
            {article.image.caption} {article.image.credit}.
          </p>
          <header className="mx-auto max-w-4xl pt-10 pb-12 sm:pt-14">
            <p className="font-medium">
              <Link
                href={categoryPath}
                className="inline-flex min-h-8 items-center bg-brass px-3 hover:bg-ink hover:text-white"
              >
                {article.category.title}
              </Link>
              <span className="ml-3">{article.kind}</span>
            </p>
            <h1 className="mt-4 text-[clamp(2.5rem,7vw,5rem)] headline">{article.title}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-snug sm:text-2xl">{article.summary}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t-2 border-ink pt-4">
              {article.credits.map((credit) => (
                <div key={credit.role + credit.contributor.id}>
                  <dt className="text-sm text-mute">{roleLabels[credit.role]}</dt>
                  <dd className="font-semibold">{credit.contributor.name}</dd>
                </div>
              ))}
              <div>
                <dt className="text-sm text-mute">Publisert</dt>
                <dd className="font-semibold">
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </dd>
              </div>
              {article.updatedAt && (
                <div>
                  <dt className="text-sm text-mute">Sist oppdatert</dt>
                  <dd className="font-semibold">
                    <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-mute">Lesetid</dt>
                <dd className="font-semibold">{readingMinutes(article)} min</dd>
              </div>
            </dl>
          </header>
          <ArticleBody blocks={article.body} />
        </div>
      </article>

      {recommended.length > 0 && (
        <section aria-labelledby="anbefalt" className="shell pt-20 pb-20">
          <h2 id="anbefalt" className="mb-8 border-t-2 border-ink pt-6 text-3xl headline">
            Anbefalt: mer om {article.category.title.toLowerCase()}
          </h2>
          <ArticleGrid articles={recommended} headingLevel="h3" />
        </section>
      )}
    </>
  );
}
