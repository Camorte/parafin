import type { Metadata } from 'next';

import { BannerImage } from '@/components/BannerImage';
import { getAboutPage } from '@/lib/content';
import { sharedOpenGraph } from '@/lib/site';

const title = 'Om oss';
const path = '/om-oss';

export async function generateMetadata(): Promise<Metadata> {
  const { summary, image } = await getAboutPage();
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
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
  };
}

export default async function About() {
  const { summary, image, paragraphs, editorialGroup } = await getAboutPage();

  return (
    <>
      <BannerImage image={image} />
      <div className="shell">
        <p className="mt-2 text-sm text-mute">
          {image.caption} {image.credit}.
        </p>
        <div className="grid gap-x-16 gap-y-6 py-12 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
          <h1 className="text-[clamp(3rem,8vw,6rem)] headline">{title}</h1>
          <div className="max-w-2xl">
            <p className="text-2xl leading-snug font-medium sm:text-3xl">{summary}</p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 font-serif text-xl leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="redaksjonen" className="bg-brass">
        <div className="shell py-14 sm:py-20">
          <h2 id="redaksjonen" className="mb-8 text-4xl headline sm:text-5xl">
            Redaksjonen
          </h2>
          <ul>
            {editorialGroup.map(({ contributor, title: role, bio }) => (
              <li
                key={contributor.id}
                className="grid gap-x-10 gap-y-1 border-t-2 border-ink py-6 md:grid-cols-[1fr_1.4fr]"
              >
                <h3 className="text-2xl headline sm:text-3xl">{contributor.name}</h3>
                <div>
                  <p className="text-lg font-semibold">{role}</p>
                  <p className="mt-1 text-lg leading-snug">{bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
