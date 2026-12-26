import assert from 'node:assert/strict';
import { test } from 'node:test';

import { laterUpdate } from './format.ts';

const publishedAt = '2026-12-20T08:00:00Z';

test('shows an update from a later day in Norway', () => {
  const justAfterMidnight = '2026-12-20T23:30:00Z';
  assert.equal(laterUpdate({ publishedAt, updatedAt: justAfterMidnight }), justAfterMidnight);
});

test('leaves out changes from the day it was published, or before', () => {
  for (const updatedAt of ['2026-12-20T15:00:00Z', '2026-12-01T08:00:00Z']) {
    assert.equal(laterUpdate({ publishedAt, updatedAt }), undefined);
  }
});
