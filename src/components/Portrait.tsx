import type { Profile } from '@/lib/types';

import { Picture } from './Picture';

/** Decorative, since the name always stands next to it. */
export function Portrait({ image }: Pick<Profile, 'image'>) {
  return (
    <div className="relative size-24 shrink-0 overflow-hidden bg-ink sm:size-32">
      {image ? (
        <Picture picture={image} alt="" fill sizes="8rem" className="object-cover" />
      ) : (
        <svg viewBox="0 0 96 96" aria-hidden className="size-full fill-white">
          <circle cx="48" cy="37" r="17" />
          <path d="M14 96c0-20 15-33 34-33s34 13 34 33z" />
        </svg>
      )}
    </div>
  );
}
