import Image, { type ImageProps } from 'next/image';

import type { SanityPicture } from '@/lib/types';
import { toImage } from '@/sanity/picture';

type Props = Pick<ImageProps, 'fill' | 'sizes' | 'className' | 'loading' | 'fetchPriority'> & {
  picture: SanityPicture;
  /** Use an empty text when the picture sits next to its own title. */
  alt?: string;
};

export function Picture({ picture, alt = picture.alt, fill, ...props }: Props) {
  const { src, width, height, focus } = toImage(picture);
  const { lqip } = picture.asset;

  return (
    <Image
      {...props}
      {...(fill ? { fill } : { width, height })}
      src={src}
      alt={alt}
      placeholder={lqip ? 'blur' : 'empty'}
      blurDataURL={lqip}
      style={{ objectPosition: focus }}
    />
  );
}
