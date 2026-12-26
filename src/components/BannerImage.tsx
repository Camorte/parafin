import type { SanityPicture } from '@/lib/types';

import { Picture } from './Picture';

export function BannerImage({ image }: { image: SanityPicture }) {
  return (
    <div className="relative h-[clamp(20rem,66svh,46rem)] w-full bg-ink">
      <Picture
        picture={image}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
}
