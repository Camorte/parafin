import assert from 'node:assert/strict';
import { test } from 'node:test';

import { toImage } from './picture.ts';

const asset = { url: 'https://cdn.sanity.io/images/p/d/a-1000x800.jpg', width: 1000, height: 800 };

test('uses the whole image, centred, when the editor has chosen nothing', () => {
  const image = toImage({ alt: '', asset });
  assert.equal(new URL(image.src).searchParams.get('rect'), null);
  assert.deepEqual([image.width, image.height, image.focus], [1000, 800, '50% 50%']);
});

test('moves the focus point along with the crop', () => {
  const image = toImage({
    alt: '',
    asset,
    crop: { left: 0.2, right: 0.3, top: 0.25, bottom: 0.25 },
    hotspot: { x: 0.3, y: 0.5 },
  });
  assert.equal(new URL(image.src).searchParams.get('rect'), '200,200,500,400');
  assert.deepEqual([image.width, image.height, image.focus], [500, 400, '20% 50%']);
});

test('keeps the focus inside the image when it was cropped away', () => {
  const crop = { left: 0.5, right: 0, top: 0, bottom: 0 };
  assert.equal(toImage({ alt: '', asset, crop, hotspot: { x: 0.1, y: 0.5 } }).focus, '0% 50%');
});
