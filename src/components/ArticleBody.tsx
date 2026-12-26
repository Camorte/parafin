import Image from 'next/image';

import type { Block } from '@/content/types';

function BodyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="mt-12 mb-4 font-sans text-3xl headline">{block.text}</h2>;
    case 'quote':
      return (
        <figure className="my-10 bg-brass px-6 py-8 font-sans sm:-mx-10 sm:px-10">
          <blockquote className="text-2xl headline leading-tight sm:text-3xl">
            «{block.text}»
          </blockquote>
          {block.source && <figcaption className="mt-4">{block.source}</figcaption>}
        </figure>
      );
    case 'image':
      return (
        <figure className="my-10 font-sans sm:-mx-10">
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            sizes="(min-width: 48rem) 46rem, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="mt-2 text-sm text-mute">
            {block.image.caption} {block.image.credit}.
          </figcaption>
        </figure>
      );
    case 'paragraph':
      return <p className="mb-6">{block.text}</p>;
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mx-auto max-w-[40rem] font-serif text-[1.1875rem] leading-[1.7]">
      {blocks.map((block, index) => (
        <BodyBlock key={index} block={block} />
      ))}
    </div>
  );
}
