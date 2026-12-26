/**
 * The only module pages read content from. Replace the function bodies with
 * Sanity queries later. The return types are the contract.
 */
import { aboutPage } from '@/content/about';
import { articles, featuredArticleSlug } from '@/content/articles';
import { categories } from '@/content/categories';
import { menu } from '@/content/menu';
import { stories } from '@/content/stories';
import type { AboutPage, Article, Category, MenuItem, Story } from '@/content/types';

import { newestFirst, recommendArticles } from './recommend';
import { searchContent, type SearchResults } from './search';

export async function getMenu(): Promise<MenuItem[]> {
  return menu;
}

export async function getAboutPage(): Promise<AboutPage> {
  return aboutPage;
}

export async function getCategories(): Promise<Category[]> {
  return Object.values(categories);
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  return (await getCategories()).find((category) => category.slug === slug);
}

export async function getArticles(): Promise<Article[]> {
  return articles.toSorted(newestFirst);
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return articles.find((article) => article.slug === slug);
}

export async function getArticlesInCategory(categorySlug: string): Promise<Article[]> {
  return (await getArticles()).filter((article) => article.category.slug === categorySlug);
}

export async function getFrontPage(): Promise<{ featured: Article; rest: Article[] }> {
  const all = await getArticles();
  const featured = all.find((article) => article.slug === featuredArticleSlug) ?? all[0];
  return { featured, rest: all.filter((article) => article !== featured) };
}

export async function getRecommendedArticles(article: Article): Promise<Article[]> {
  return recommendArticles(article, articles);
}

export async function getStories(): Promise<Story[]> {
  return stories.toSorted(newestFirst);
}

export async function getStory(slug: string): Promise<Story | undefined> {
  return stories.find((story) => story.slug === slug);
}

export async function search(query: string): Promise<SearchResults> {
  return searchContent(query, await getArticles(), await getStories());
}
