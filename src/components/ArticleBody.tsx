import { PortableText, type PortableTextComponents } from 'next-sanity';

import { pictureCaption } from '@/lib/picture-caption';
import type { Article, PictureBlock, QuoteBlock, VideoBlock } from '@/lib/types';
import { parseVideoUrl } from '@/lib/video';

import { Picture } from './Picture';

function Quote({ value: { text, source, style } }: { value: QuoteBlock }) {
  const isHighlighted = style === 'highlighted';

  return (
    <figure
      className={
        isHighlighted
          ? '-mx-4 my-12 bg-accent px-4 py-8 font-sans text-on-accent sm:mx-0 sm:px-10 sm:py-10'
          : 'my-12 sm:my-14'
      }
    >
      <blockquote
        className={
          isHighlighted
            ? 'text-2xl headline leading-tight sm:text-3xl'
            : 'text-[1.625rem] leading-snug text-balance italic sm:text-[2rem]'
        }
      >
        «{text}»
      </blockquote>
      {source && <figcaption className="mt-4 font-sans text-base">{source}</figcaption>}
    </figure>
  );
}

function PictureFigure({ value: { image, size } }: { value: PictureBlock }) {
  if (!image?.asset) return null;
  const isWide = size === 'wide';

  return (
    <figure className={`my-12 font-sans sm:my-14 ${isWide ? 'lg:-mr-64' : ''}`}>
      <Picture
        picture={image}
        sizes={`(min-width: 64rem) ${isWide ? '56rem' : '40rem'}, 100vw`}
        className="h-auto w-full"
      />
      <figcaption className="mt-2 text-sm text-mute">{pictureCaption(image)}</figcaption>
    </figure>
  );
}

function VideoFigure({ value: { url, title, caption, size } }: { value: VideoBlock }) {
  const video = parseVideoUrl(url ?? '');
  if (!video) return null;

  return (
    <figure className={`my-12 font-sans sm:my-14 ${size === 'wide' ? 'lg:-mr-64' : ''}`}>
      <iframe
        src={video.embedUrl}
        title={title ?? `Video fra ${video.provider}`}
        loading="lazy"
        allow="encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        className="aspect-video w-full bg-ink"
      />
      {caption && <figcaption className="mt-2 text-sm text-mute">{caption}</figcaption>}
    </figure>
  );
}

export const textMarks: PortableTextComponents['marks'] = {
  link: ({ value, children }) => (
    <a
      href={value?.href}
      className="underline underline-offset-4 hover:bg-accent hover:text-on-accent"
    >
      {children}
    </a>
  ),
};

const components: PortableTextComponents = {
  types: { quoteBlock: Quote, pictureBlock: PictureFigure, videoBlock: VideoFigure },
  marks: textMarks,
  block: {
    h2: ({ children }) => (
      <h2 className="mt-14 mb-4 font-sans text-[1.75rem] headline">{children}</h2>
    ),
    normal: ({ children }) => (
      <p className="mb-[1.4em] first:text-[1.375rem] first:leading-[1.6] sm:first:text-2xl sm:first:leading-[1.6]">
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-[1.4em] list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => (
      <ol className="mb-[1.4em] list-decimal space-y-2 pl-6">{children}</ol>
    ),
  },
};

export function ArticleBody({ body }: Pick<Article, 'body'>) {
  return (
    <div className="shell">
      <div className="reading-column font-serif text-[1.1875rem] leading-[1.7] sm:text-xl sm:leading-[1.75]">
        <PortableText value={body ?? []} components={components} />
      </div>
    </div>
  );
}
