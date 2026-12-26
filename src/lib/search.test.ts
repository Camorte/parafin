import assert from 'node:assert/strict';
import { test } from 'node:test';

import { type SearchableArticle, type SearchableStory, searchContent } from './search.ts';

const article = (slug: string, title: string, text: string) =>
  ({
    slug,
    title,
    text,
    kind: 'Essay',
    summary: '',
    category: { title: 'Film' },
    names: ['Tor Vestbakk'],
    quotes: null,
  }) as unknown as SearchableArticle;

const articles = [
  article('body', 'Én lampe er nok', 'Alle ser på solnedgangen.'),
  article('title', 'Til forsvar for solnedgangen', 'En klisjé som virker.'),
];

const stories = [
  {
    slug: 'story',
    title: 'Nøkkelen under matta',
    form: 'Novelle',
    summary: '',
    author: { name: 'Solveig Myrdal' },
    texts: [{ title: null, text: 'Gangen luktet av middag.' }],
  },
] as unknown as SearchableStory[];

const slugs = (query: string) => {
  const results = searchContent(query, articles, stories);
  return [...results.articles, ...results.stories].map(({ slug }) => slug);
};

test('ranks a title match above a match in the body', () => {
  assert.deepEqual(slugs('solnedgangen'), ['title', 'body']);
});

test('ignores case, also for Norwegian letters', () => {
  assert.deepEqual(slugs('NØKKELEN UNDER'), ['story']);
});

test('requires every word to match, also across fields', () => {
  assert.deepEqual(slugs('vestbakk klisjé'), ['title']);
  assert.deepEqual(slugs('solnedgangen romskip'), []);
});

test('finds nothing for an empty query', () => {
  assert.deepEqual(slugs('   '), []);
});
