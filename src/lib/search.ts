import type { ArticleSummary, StorySummary } from './types.ts';

export type SearchableArticle = ArticleSummary & {
  names: string[] | null;
  text: string | null;
  quotes: string[] | null;
};

export type SearchableStory = StorySummary & {
  texts: { title: string | null; text: string | null }[] | null;
};

export type SearchResults = { articles: ArticleSummary[]; stories: StorySummary[] };

type Field = { text: string; weight: number };

const normalize = (text: string) => text.toLocaleLowerCase('nb');

function articleFields(article: SearchableArticle): Field[] {
  return [
    { text: article.title, weight: 10 },
    { text: `${article.category.title} ${article.kind}`, weight: 5 },
    { text: (article.names ?? []).join(' '), weight: 5 },
    { text: article.summary, weight: 3 },
    { text: [article.text ?? '', ...(article.quotes ?? [])].join(' '), weight: 1 },
  ];
}

function storyFields(story: SearchableStory): Field[] {
  return [
    { text: story.title, weight: 10 },
    { text: `${story.form} ${story.author.name}`, weight: 5 },
    { text: story.summary, weight: 3 },
    {
      text: (story.texts ?? []).map(({ title, text }) => `${title ?? ''} ${text ?? ''}`).join(' '),
      weight: 1,
    },
  ];
}

/** Every word must match somewhere. Returns 0 when one is missing. */
function score(words: string[], fields: Field[]): number {
  const normalized = fields.map((field) => ({ ...field, text: normalize(field.text) }));
  const perWord = words.map((word) =>
    normalized.reduce((sum, field) => sum + (field.text.includes(word) ? field.weight : 0), 0),
  );
  return perWord.includes(0) ? 0 : perWord.reduce((sum, value) => sum + value, 0);
}

function rank<T>(items: T[], words: string[], fields: (item: T) => Field[]): T[] {
  return items
    .map((item) => ({ item, score: score(words, fields(item)) }))
    .filter((result) => result.score > 0)
    .toSorted((a, b) => b.score - a.score)
    .map((result) => result.item);
}

export function searchContent(
  query: string,
  articles: SearchableArticle[],
  stories: SearchableStory[],
): SearchResults {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return { articles: [], stories: [] };
  return {
    articles: rank(articles, words, articleFields),
    stories: rank(stories, words, storyFields),
  };
}
