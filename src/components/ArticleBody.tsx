import Image from 'next/image';

import type { Block } from '@/content/types';

type BlockOf<Type extends Block['type']> = Extract<Block, { type: Type }>;

function Quote({ block }: { block: BlockOf<'quote'> }) {
  const isHighlighted = block.style === 'highlighted';

  return (
    <figure
      className={
        isHighlighted
          ? '-mx-4 my-12 bg-brass px-4 py-8 font-sans sm:mx-0 sm:px-10 sm:py-10'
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
        «{block.text}»
      </blockquote>
      {block.source && <figcaption className="mt-4 font-sans text-base">{block.source}</figcaption>}
    </figure>
  );
}

function Picture({ block: { image, size } }: { block: BlockOf<'image'> }) {
  const isWide = size === 'wide';

  return (
    <figure className={`my-12 font-sans sm:my-14 ${isWide ? 'lg:-mr-64' : ''}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={`(min-width: 64rem) ${isWide ? '56rem' : '40rem'}, 100vw`}
        className="h-auto w-full"
      />
      <figcaption className="mt-2 text-sm text-mute">
        {image.caption} {image.credit}.
      </figcaption>
    </figure>
  );
}

function BodyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="mt-14 mb-4 font-sans text-[1.75rem] headline">{block.text}</h2>;
    case 'quote':
      return <Quote block={block} />;
    case 'image':
      return <Picture block={block} />;
    case 'paragraph':
      return (
        <p className="mb-[1.4em] first:text-[1.375rem] first:leading-[1.6] sm:first:text-2xl sm:first:leading-[1.6]">
          {block.text}
        </p>
      );
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="shell">
      <div className="reading-column font-serif text-[1.1875rem] leading-[1.7] sm:text-xl sm:leading-[1.75]">
        {blocks.map((block, index) => (
          <BodyBlock key={index} block={block} />
        ))}
      </div>
    </div>
  );
}
