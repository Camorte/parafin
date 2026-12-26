import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { StoryPile } from '@/components/StoryPile';
import { getStories, getStoriesAreOn } from '@/lib/content';

const description = 'Noveller, romaner, dikt og føljetonger du kan lese her.';

export const metadata: Metadata = {
  title: 'Fortellinger',
  description,
  alternates: { canonical: '/fortellinger' },
};

export default async function StoriesPage() {
  const [stories, storiesAreOn] = await Promise.all([getStories(), getStoriesAreOn()]);
  if (!storiesAreOn) notFound();

  return (
    <div className="min-h-full bg-night text-white">
      <div className="shell py-14 sm:py-20">
        <h1 className="font-serif text-[clamp(3rem,10vw,7.5rem)] leading-none font-semibold tracking-tight">
          Fortellinger
        </h1>
        <p className="mt-6 mb-14 max-w-xl text-xl leading-snug text-dusk">
          {description} Jo tykkere rygg, jo lengre fortelling.
        </p>
        <StoryPile stories={stories} />
      </div>
    </div>
  );
}
