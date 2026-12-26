import type { Article } from '../content/types.ts';

export const newestFirst = (a: { publishedAt: string }, b: { publishedAt: string }) =>
  Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

export function recommendArticles(current: Article, all: Article[], limit = 3): Article[] {
  return all
    .filter(
      (article) => article.slug !== current.slug && article.category.slug === current.category.slug,
    )
    .toSorted(newestFirst)
    .slice(0, limit);
}
