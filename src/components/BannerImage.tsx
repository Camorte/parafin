import Image from 'next/image';

import type { ContentImage } from '@/content/types';

export function BannerImage({ image }: { image: ContentImage }) {
  return (
    <div className="relative h-[clamp(20rem,66svh,46rem)] w-full bg-ink">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: image.focus }}
      />
    </div>
  );
}
