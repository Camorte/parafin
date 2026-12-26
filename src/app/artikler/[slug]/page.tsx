import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticleBody } from '@/components/ArticleBody';
import { ArticleGrid } from '@/components/ArticleGrid';
import { ArticleHeader } from '@/components/ArticleHeader';
import { JsonLd } from '@/components/JsonLd';
import { getArticle, getArticles, getRecommendedArticles } from '@/lib/content';
import { sharedOpenGraph } from '@/lib/site';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';

type Props = PageProps<'/artikler/[slug]'>;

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
        <ArticleHeader article={article} />
        <div className="shell">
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
