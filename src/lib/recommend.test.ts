import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Article } from '../content/types.ts';
import { recommendArticles } from './recommend.ts';

const article = (slug: string, category: string, publishedAt: string) =>
  ({ slug, publishedAt, category: { slug: category } }) as Article;

const current = article('current', 'film', '2026-05-01T00:00:00Z');

test('recommends the newest articles in the same category, without the current one', () => {
  const all = [
    article('old', 'film', '2026-01-01T00:00:00Z'),
    article('other-category', 'kunst', '2026-06-01T00:00:00Z'),
    current,
    // Later in real time than 'second', although the text sorts before it.
    article('newest', 'film', '2026-04-01T23:30:00-02:00'),
    article('second', 'film', '2026-04-02T00:30:00+02:00'),
    article('third', 'film', '2026-02-01T00:00:00Z'),
  ];
  assert.deepEqual(
    recommendArticles(current, all).map((a) => a.slug),
    ['newest', 'second', 'third'],
  );
});

test('recommends nothing when the category has no other articles', () => {
  assert.deepEqual(recommendArticles(current, [current]), []);
});
