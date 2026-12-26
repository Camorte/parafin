import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortableText, type PortableTextComponents } from 'next-sanity';

import { textMarks } from '@/components/ArticleBody';
import { BannerImage } from '@/components/BannerImage';
import { Portrait } from '@/components/Portrait';
import { getAboutPage } from '@/lib/content';
import { pictureCaption } from '@/lib/picture-caption';
import { sharedOpenGraph } from '@/lib/site';
import { toSocialImage } from '@/sanity/picture';

const title = 'Om oss';
const path = '/om-oss';

const textComponents: PortableTextComponents = {
  marks: textMarks,
  block: {
    normal: ({ children }) => <p className="mt-5 font-serif text-xl leading-relaxed">{children}</p>,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage();
  if (!page) return { title };
  const { summary, image } = page;
  return {
    title,
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      type: 'website',
      url: path,
      title,
      description: summary,
      images: [toSocialImage(image)],
    },
  };
}

export default async function About() {
  const page = await getAboutPage();
  if (!page) notFound();
  const { summary, image, text, editorialGroup } = page;

  return (
    <>
      <BannerImage image={image} />
      <div className="shell">
        <p className="mt-2 text-sm text-mute">{pictureCaption(image)}</p>
        <div className="grid gap-x-16 gap-y-6 py-12 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
          <h1 className="text-[clamp(3rem,8vw,6rem)] headline">{title}</h1>
          <div className="max-w-2xl">
            <p className="text-2xl leading-snug font-medium sm:text-3xl">{summary}</p>
            <PortableText value={text ?? []} components={textComponents} />
          </div>
        </div>
      </div>

      <section aria-labelledby="redaksjonen" className="bg-accent text-on-accent">
        <div className="shell py-14 sm:py-20">
          <h2 id="redaksjonen" className="mb-8 text-4xl headline sm:text-5xl">
            Redaksjonen
          </h2>
          <ul>
            {(editorialGroup ?? []).map(({ contributor, title: role, bio }) => (
              <li
                key={contributor.id}
                className="grid items-center gap-x-10 gap-y-4 border-t-2 border-current py-6 md:grid-cols-[1fr_1.4fr]"
              >
                <div className="flex items-center gap-5">
                  <Portrait image={contributor.image} />
                  <h3 className="text-2xl headline sm:text-3xl">{contributor.name}</h3>
                </div>
                <div>
                  {role && <p className="text-lg font-semibold">{role}</p>}
                  {bio && <p className="mt-1 text-lg leading-snug">{bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
