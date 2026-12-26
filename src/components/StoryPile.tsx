import Link from 'next/link';

import type { StorySummary } from '@/lib/types';

const spineColors: Record<StorySummary['spine'], string> = {
  red: 'bg-spine-red text-white',
  green: 'bg-spine-green text-white',
  brass: 'bg-spine-brass text-ink',
  rose: 'bg-spine-rose text-ink',
  sky: 'bg-spine-sky text-ink',
  paper: 'bg-spine-paper text-ink',
};

const offsets = ['sm:mr-[7%]', 'sm:ml-[9%] sm:mr-[3%]', 'sm:ml-[3%] sm:mr-[12%]', 'sm:ml-[6%]'];

const spineHeight = (pages: number) => `${(5.8 + pages * 0.022).toFixed(2)}rem`;

type Props = { stories: StorySummary[]; headingLevel?: 'h2' | 'h3' };

export function StoryPile({ stories, headingLevel: Heading = 'h2' }: Props) {
  return (
    <ul className="max-sm:-mx-(--gutter) max-sm:overflow-x-clip max-sm:pl-(--gutter)">
      {stories.map((story, index) => (
        <li key={story.slug} className={offsets[index % offsets.length]}>
          <article
            className={`${spineColors[story.spine]} relative flex items-center gap-4 rounded-l-md px-6 py-4 transition-transform duration-300 motion-reduce:translate-x-0! motion-reduce:transition-none max-sm:-mr-3 max-sm:hover:-translate-x-3 max-sm:active:-translate-x-3 sm:gap-8 sm:rounded-r-xs sm:px-8 sm:hover:translate-x-3`}
            style={{ minHeight: spineHeight(story.pages) }}
          >
            <span aria-hidden className="w-1.5 self-stretch border-x-2 border-current opacity-50" />
            <div className="flex min-w-0 flex-1 flex-col gap-x-8 gap-y-1 sm:flex-row sm:items-center sm:justify-between">
              <Heading className="font-serif text-2xl leading-tight font-semibold sm:text-3xl">
                <Link href={`/fortellinger/${story.slug}`} className="after:absolute after:inset-0">
                  {story.title}
                </Link>
              </Heading>
              <p className="sm:shrink-0 sm:text-right">
                {story.author.name}
                <br className="hidden sm:inline" />
                <span className="sm:hidden"> · </span>
                {story.form}, {story.pages} sider
              </p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
