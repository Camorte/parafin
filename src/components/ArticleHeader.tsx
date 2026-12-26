import Image from 'next/image';
import Link from 'next/link';

import type { Article } from '@/content/types';
import { formatDate } from '@/lib/format';

const roleLabels = {
  tekst: 'Tekst',
  foto: 'Foto',
  illustrasjon: 'Illustrasjon',
  redaktør: 'Redaktør',
};

export function ArticleHeader({ article }: { article: Article }) {
  const { category, credits, image, publishedAt, updatedAt } = article;

  return (
    <header className="shell pt-4 pb-12 sm:pt-8 sm:pb-16">
      <figure>
        <div className="relative aspect-[4/3] bg-line sm:aspect-[21/9]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 82rem) 76rem, 100vw"
            className="object-cover"
            style={{ objectPosition: image.focus }}
          />
        </div>
        <figcaption className="mt-2 text-sm text-mute">
          {image.caption} {image.credit}.
        </figcaption>
      </figure>
      <p className="mt-8 font-medium sm:mt-10">
        <Link
          href={`/kategori/${category.slug}`}
          className="inline-flex min-h-8 items-center bg-brass px-3 hover:bg-ink hover:text-white"
        >
          {category.title}
        </Link>
        <span className="ml-3">{article.kind}</span>
      </p>
      <div className="mt-4 grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.7fr_1fr]">
        <h1 className="text-[clamp(2.75rem,7.5vw,6rem)] headline">{article.title}</h1>
        <p className="max-w-2xl text-xl leading-snug sm:text-2xl lg:pb-2">{article.summary}</p>
      </div>
      <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t-2 border-ink pt-4">
        {credits.map((credit) => (
          <div key={credit.role + credit.contributor.id}>
            <dt className="text-sm text-mute">{roleLabels[credit.role]}</dt>
            <dd className="font-semibold">{credit.contributor.name}</dd>
          </div>
        ))}
        <div>
          <dt className="text-sm text-mute">Publisert</dt>
          <dd className="font-semibold">
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          </dd>
        </div>
        {updatedAt && (
          <div>
            <dt className="text-sm text-mute">Sist oppdatert</dt>
            <dd className="font-semibold">
              <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            </dd>
          </div>
        )}
      </dl>
    </header>
  );
}
