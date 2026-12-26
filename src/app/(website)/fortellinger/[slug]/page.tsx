import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText, type PortableTextComponents } from 'next-sanity';

import { textMarks } from '@/components/ArticleBody';
import { JsonLd } from '@/components/JsonLd';
import { getSlugs, getStory } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { sharedOpenGraph } from '@/lib/site';
import { breadcrumbJsonLd, storyJsonLd } from '@/lib/structured-data';

const textComponents: PortableTextComponents = {
  marks: textMarks,
  block: {
    normal: ({ children }) => <p className="mb-5 whitespace-pre-line">{children}</p>,
  },
};

type Props = PageProps<'/fortellinger/[slug]'>;

export async function generateStaticParams() {
  return (await getSlugs('story')).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getStory((await params).slug);
  if (!story) return {};
  const path = `/fortellinger/${story.slug}`;
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      type: 'article',
      url: path,
      title: story.title,
      description: story.summary,
    },
  };
}

export default async function StoryPage({ params }: Props) {
  const story = await getStory((await params).slug);
  if (!story) notFound();
  const tableOfContents = story.chapters
    .map((chapter, index) => ({ title: chapter.title, id: `del-${index + 1}` }))
    .filter((entry) => entry.title);

  return (
    <article>
      <JsonLd data={storyJsonLd(story)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Forside', path: '/' },
          { name: 'Fortellinger', path: '/fortellinger' },
          { name: story.title, path: `/fortellinger/${story.slug}` },
        ])}
      />

      <header className="bg-night text-white">
        <div className="mx-auto max-w-[46rem] px-5 py-16 sm:py-24">
          <Link
            href="/fortellinger"
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline"
          >
            Alle fortellinger
          </Link>
          <h1 className="mt-6 font-serif text-[clamp(2.75rem,8vw,5.5rem)] leading-none font-semibold tracking-tight">
            {story.title}
          </h1>
          <p className="mt-5 text-xl">{story.author.name}</p>
          <p className="mt-6 text-xl leading-snug text-dusk">{story.summary}</p>
          <p className="mt-6 text-dusk">
            {story.form}, {story.pages} sider. Publisert{' '}
            <time dateTime={story.publishedAt}>{formatDate(story.publishedAt)}</time>.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[40rem] px-5 py-14 font-serif text-xl leading-[1.75]">
        {tableOfContents.length > 1 && (
          <nav aria-label="Innhold" className="mb-14 font-sans text-base">
            <ol>
              {tableOfContents.map(({ title, id }) => (
                <li key={id} className="border-b border-line">
                  <a
                    href={`#${id}`}
                    className="flex min-h-11 items-center px-1 font-medium hover:bg-accent hover:text-on-accent"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {story.chapters.map((chapter, index) => (
          <section key={index} id={`del-${index + 1}`} className="mb-16">
            {chapter.title && (
              <h2 className="mb-6 text-3xl leading-tight font-semibold">{chapter.title}</h2>
            )}
            <PortableText value={chapter.text ?? []} components={textComponents} />
          </section>
        ))}
        {story.isExcerpt && (
          <p className="border-t border-line pt-6 font-sans text-base text-mute">
            Her slutter utdraget i prototypen.
          </p>
        )}
      </div>
    </article>
  );
}
