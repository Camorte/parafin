import type { Article } from '@/content/types';

const date = new Intl.DateTimeFormat('nb-NO', { dateStyle: 'long', timeZone: 'Europe/Oslo' });

export const formatDate = (iso: string) => date.format(new Date(iso));

export function readingMinutes(article: Article): number {
  const words = article.body
    .map((block) => (block.type === 'image' ? '' : block.text))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
