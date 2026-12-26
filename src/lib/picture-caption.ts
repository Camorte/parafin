import type { SanityPicture } from '@/lib/types';

export const pictureCaption = ({ caption, credit }: SanityPicture) =>
  [caption, credit && `${credit}.`].filter(Boolean).join(' ');
