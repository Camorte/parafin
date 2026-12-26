import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticleGrid } from '@/components/ArticleGrid';
import { getArticlesInCategory, getCategory, getSlugs } from '@/lib/content';

type Props = PageProps<'/kategori/[slug]'>;

export async function generateStaticParams() {
  return (await getSlugs('category')).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory((await params).slug);
  if (!category) return {};
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: `/kategori/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [category, articles] = await Promise.all([getCategory(slug), getArticlesInCategory(slug)]);
  if (!category) notFound();

  return (
    <>
      <div className="bg-accent text-on-accent">
        <div className="shell py-12 sm:py-16">
          <h1 className="text-[clamp(3rem,9vw,6.5rem)] headline">{category.title}</h1>
          <p className="mt-4 max-w-xl text-xl leading-snug">{category.description}</p>
        </div>
      </div>
      <div className="shell py-14">
        {articles.length > 0 ? (
          <ArticleGrid articles={articles} />
        ) : (
          <p className="text-lg">Det er ingen artikler i denne kategorien ennå.</p>
        )}
      </div>
    </>
  );
}
