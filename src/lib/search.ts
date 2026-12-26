import type { Article, Block, Story } from '../content/types.ts';

export type SearchResults = { articles: Article[]; stories: Story[] };

type Field = { text: string; weight: number };

const normalize = (text: string) => text.toLocaleLowerCase('nb');

function blockText(block: Block): string {
  return block.type === 'image' ? block.image.caption : block.text;
}

function articleFields(article: Article): Field[] {
  return [
    { text: article.title, weight: 10 },
    { text: `${article.category.title} ${article.kind}`, weight: 5 },
    { text: article.credits.map((credit) => credit.contributor.name).join(' '), weight: 5 },
    { text: article.summary, weight: 3 },
    { text: article.body.map(blockText).join(' '), weight: 1 },
  ];
}

function storyFields(story: Story): Field[] {
  return [
    { text: story.title, weight: 10 },
    { text: `${story.form} ${story.author.name}`, weight: 5 },
    { text: story.summary, weight: 3 },
    { text: story.chapters.flatMap((c) => [c.title ?? '', ...c.paragraphs]).join(' '), weight: 1 },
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

export function searchContent(query: string, articles: Article[], stories: Story[]): SearchResults {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return { articles: [], stories: [] };
  return {
    articles: rank(articles, words, articleFields),
    stories: rank(stories, words, storyFields),
  };
}
