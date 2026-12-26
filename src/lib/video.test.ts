import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseVideoUrl } from './video.ts';

const embedUrl = (url: string) => parseVideoUrl(url)?.embedUrl;

test('understands the YouTube links people copy', () => {
  for (const url of [
    'https://www.youtube.com/watch?v=aqz-KE-bpKQ&t=30s',
    'https://m.youtube.com/watch?list=PL123&v=aqz-KE-bpKQ',
    'https://youtu.be/aqz-KE-bpKQ?si=abc',
    'https://www.youtube.com/shorts/aqz-KE-bpKQ',
    'https://www.youtube.com/live/aqz-KE-bpKQ',
  ]) {
    assert.equal(embedUrl(url), 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ', url);
  }
});

test('understands the Vimeo links people copy', () => {
  for (const url of [
    'https://vimeo.com/76979871',
    'https://vimeo.com/channels/staffpicks/76979871',
    'https://vimeo.com/showcase/1234/video/76979871',
    'https://player.vimeo.com/video/76979871',
  ]) {
    assert.equal(embedUrl(url), 'https://player.vimeo.com/video/76979871?dnt=1', url);
  }
});

test('keeps the code that unlisted Vimeo videos need', () => {
  const expected = 'https://player.vimeo.com/video/76979871?dnt=1&h=ab12cd34ef';
  assert.equal(embedUrl('https://vimeo.com/76979871/ab12cd34ef'), expected);
  assert.equal(embedUrl('https://player.vimeo.com/video/76979871?h=ab12cd34ef'), expected);
});

test('rejects everything else', () => {
  for (const url of [
    'ikke en adresse',
    'https://www.youtube.com/@parafin',
    'https://www.youtube.com/watch?v=for-kort',
    'https://vimeo.com/parafin',
    'https://youtube.com.example.no/watch?v=aqz-KE-bpKQ',
    'https://example.no/76979871',
  ]) {
    assert.equal(parseVideoUrl(url), null, url);
  }
});
