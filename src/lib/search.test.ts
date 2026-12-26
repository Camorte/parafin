import assert from 'node:assert/strict';
import { test } from 'node:test';

import { articles } from '../content/articles.ts';
import { stories } from '../content/stories.ts';
import { searchContent } from './search.ts';

const slugs = (query: string) => {
  const results = searchContent(query, articles, stories);
  return [...results.articles, ...results.stories].map((item) => item.slug);
};

test('ranks a title match above a match in the body', () => {
  assert.equal(slugs('solnedgangen')[0], 'til-forsvar-for-solnedgangen');
});

test('ignores case, also for Norwegian letters', () => {
  assert.deepEqual(slugs('NØKKELEN UNDER'), ['nokkelen-under-matta']);
});

test('requires every word to match', () => {
  assert.ok(slugs('korpset').length > 0);
  assert.deepEqual(slugs('korpset romskip'), []);
});

test('finds nothing for an empty query', () => {
  assert.deepEqual(slugs('   '), []);
});
