/** The only module pages read content from. */
import { cache } from 'react';

import { fetchContent, fetchPublished } from '@/sanity/client';
import * as queries from '@/sanity/queries';

import { type SearchableArticle, type SearchableStory, searchContent } from './search';
import type {
  AboutPage,
  Article,
  ArticleSummary,
  Category,
  FeaturedArticle,
  MenuItem,
  Story,
  StorySummary,
} from './types';

const everything = 10_000;

type MenuEntry = {
  _type: 'categoryLink' | 'pageLink';
  label?: string;
  page?: string;
  category?: Category;
};

const pages: Record<string, MenuItem> = {
  stories: { label: 'Fortellinger', href: '/fortellinger' },
  about: { label: 'Om oss', href: '/om-oss' },
};

export async function getMenu(): Promise<MenuItem[]> {
  const entries = await fetchContent<MenuEntry[] | null>(queries.menuQuery);
  return (entries ?? []).flatMap(({ label, page, category }) => {
    const target = category
      ? { label: category.title, href: `/kategori/${category.slug}` }
      : pages[page ?? ''];
    return target ? [{ ...target, label: label || target.label }] : [];
  });
}

export const getSlugs = (type: 'article' | 'story' | 'category') =>
  fetchPublished<string[]>(queries.slugsQuery, { type });

export const getArticles = (limit = everything) =>
  fetchContent<ArticleSummary[]>(queries.articlesQuery, { limit });

export const getArticle = cache((slug: string) =>
  fetchContent<Article | null>(queries.articleQuery, { slug }),
);

export const getCategories = () => fetchContent<Category[]>(queries.categoriesQuery);

export const getCategory = cache((slug: string) =>
  fetchContent<Category | null>(queries.categoryQuery, { slug }),
);

export const getArticlesInCategory = (slug: string) =>
  fetchContent<ArticleSummary[]>(queries.categoryArticlesQuery, { slug });

/** The newest article takes the banner until an editor has chosen one. */
export async function getFrontPage(count = 8) {
  const [chosen, newest] = await Promise.all([
    fetchContent<FeaturedArticle | null>(queries.featuredArticleQuery),
    getArticles(count + 1),
  ]);
  const featured: FeaturedArticle | undefined = chosen ?? newest.at(0);
  const rest = newest.filter(({ slug }) => slug !== featured?.slug).slice(0, count);
  return { featured, rest };
}

export const getStories = (limit = everything) =>
  fetchContent<StorySummary[]>(queries.storiesQuery, { limit });

export const getStoriesAreOn = () => fetchContent<boolean>(queries.storiesAreOnQuery);

export const getStory = cache((slug: string) =>
  fetchContent<Story | null>(queries.storyQuery, { slug }),
);

export const getAboutPage = cache(() => fetchContent<AboutPage | null>(queries.aboutPageQuery));

export async function search(query: string) {
  if (!query) return { articles: [], stories: [] };
  const [articles, stories] = await Promise.all([
    fetchContent<SearchableArticle[]>(queries.searchArticlesQuery),
    fetchContent<SearchableStory[]>(queries.searchStoriesQuery),
  ]);
  return searchContent(query, articles, stories);
}
