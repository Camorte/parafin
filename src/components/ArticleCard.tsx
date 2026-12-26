import Image from 'next/image';
import Link from 'next/link';

import type { Article } from '@/content/types';
import { formatDate } from '@/lib/format';

type Props = { article: Article; size?: 'large' | 'small'; headingLevel?: 'h2' | 'h3' };

export function ArticleCard({ article, size = 'small', headingLevel: Heading = 'h2' }: Props) {
  const isLarge = size === 'large';

  return (
    <article className="group relative">
      <div
        className={`relative overflow-hidden bg-line ${isLarge ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
      >
        <Image
          src={article.image.src}
          alt=""
          fill
          sizes={isLarge ? '(min-width: 48rem) 50vw, 100vw' : '(min-width: 64rem) 33vw, 100vw'}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          style={{ objectPosition: article.image.focus }}
        />
      </div>
      <p className="mt-4 text-sm font-medium">
        {article.category.title}
        <span className="font-normal text-mute"> · {article.kind}</span>
      </p>
      <Heading className={`mt-1 headline ${isLarge ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>
        <Link
          href={`/artikler/${article.slug}`}
          className="decoration-brass decoration-4 underline-offset-4 group-hover:underline after:absolute after:inset-0"
        >
          {article.title}
        </Link>
      </Heading>
      <p className={`mt-2 leading-snug ${isLarge ? 'text-lg' : ''}`}>{article.summary}</p>
      <p className="mt-2 text-sm text-mute">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </p>
    </article>
  );
}
