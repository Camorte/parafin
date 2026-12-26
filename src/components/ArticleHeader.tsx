import Link from 'next/link';

import { formatDate, laterUpdate } from '@/lib/format';
import { pictureCaption } from '@/lib/picture-caption';
import type { Article } from '@/lib/types';

import { Picture } from './Picture';

const roleLabels = {
  tekst: 'Tekst',
  foto: 'Foto',
  illustrasjon: 'Illustrasjon',
  redaktør: 'Redaktør',
};

function TopPicture({ image }: Pick<Article, 'image'>) {
  return (
    <figure>
      <div className="relative aspect-[4/3] bg-line sm:aspect-[21/9]">
        <Picture
          picture={image}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 82rem) 76rem, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-sm text-mute">{pictureCaption(image)}</figcaption>
    </figure>
  );
}

function Category({ article }: { article: Article }) {
  return (
    <p className="font-medium">
      <Link
        href={`/kategori/${article.category.slug}`}
        className="inline-flex min-h-8 items-center bg-accent px-3 text-on-accent hover:bg-ink hover:text-white"
      >
        {article.category.title}
      </Link>
      <span className="ml-3">{article.kind}</span>
    </p>
  );
}

type MetaProps = { article: Article; isSidebar?: boolean };

function Meta({ article, isSidebar }: MetaProps) {
  const { credits, publishedAt } = article;
  const updatedAt = laterUpdate(article);

  return (
    <dl className={`flex flex-wrap gap-x-8 gap-y-4 ${isSidebar ? 'lg:flex-col' : ''}`}>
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
  );
}

function StandardIntro({ article }: { article: Article }) {
  return (
    <div className="mt-8 grid gap-x-12 gap-y-8 sm:mt-10 lg:grid-cols-[1fr_14rem]">
      <div>
        <Category article={article} />
        <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4rem)] headline">{article.title}</h1>
        <p className="mt-4 reading-column text-xl leading-snug sm:text-2xl">{article.summary}</p>
      </div>
      <Meta article={article} isSidebar />
    </div>
  );
}

function FeatureIntro({ article }: { article: Article }) {
  return (
    <div className="mt-8 sm:mt-10">
      <Category article={article} />
      <div className="mt-4 grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.7fr_1fr]">
        <h1 className="text-[clamp(2.75rem,7.5vw,6rem)] headline">{article.title}</h1>
        <p className="text-xl leading-snug sm:text-2xl lg:pb-2">{article.summary}</p>
      </div>
      <div className="mt-8 border-t-2 border-ink pt-4">
        <Meta article={article} />
      </div>
    </div>
  );
}

const intros = { standard: StandardIntro, feature: FeatureIntro };

export function ArticleHeader({ article }: { article: Article }) {
  const Intro = intros[article.layout ?? 'standard'];

  return (
    <header className="shell pt-4 pb-10 sm:pt-8 sm:pb-12">
      <TopPicture image={article.image} />
      <Intro article={article} />
    </header>
  );
}
