import type { SanityPicture } from '../lib/types.ts';

const maxWidth = 2400;
const social = { width: 1200, height: 630 };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const percent = (value: number) => `${Math.round(value * 100)}%`;

/** Applies the crop and focus point that the editor chose in Sanity. */
function applyCrop({ asset, crop, hotspot }: SanityPicture) {
  const { top, right, bottom, left } = { top: 0, right: 0, bottom: 0, left: 0, ...crop };
  const { x, y } = { x: 0.5, y: 0.5, ...hotspot };
  const width = Math.round(asset.width * (1 - left - right));
  const height = Math.round(asset.height * (1 - top - bottom));

  const url = new URL(asset.url);
  if (crop) {
    const position = [Math.round(asset.width * left), Math.round(asset.height * top)];
    url.searchParams.set('rect', [...position, width, height].join(','));
  }
  const focus = {
    x: clamp((x - left) / (1 - left - right)),
    y: clamp((y - top) / (1 - top - bottom)),
  };
  return { url, width, height, focus };
}

export function toImage(picture: SanityPicture) {
  const { url, width, height, focus } = applyCrop(picture);
  url.searchParams.set('w', String(maxWidth));
  url.searchParams.set('fit', 'max');
  return { src: url.toString(), width, height, focus: `${percent(focus.x)} ${percent(focus.y)}` };
}

/** The picture shown when a page is shared. */
export function toSocialImage(picture: SanityPicture) {
  const { url, focus } = applyCrop(picture);
  const params = {
    w: social.width,
    h: social.height,
    fit: 'crop',
    crop: 'focalpoint',
    'fp-x': focus.x.toFixed(2),
    'fp-y': focus.y.toFixed(2),
    fm: 'jpg',
  };
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, String(value));
  return { url: url.toString(), ...social, alt: picture.alt };
}
