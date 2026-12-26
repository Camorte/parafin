/**
 * Writes the sample content as a folder Sanity can import. Run with:
 * npm run sample-content
 */
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';

import { aboutPage } from './sample-content/about.ts';
import { articles, featuredArticleSlug } from './sample-content/articles.ts';
import { categories } from './sample-content/categories.ts';
import { contributors } from './sample-content/contributors.ts';
import { stories } from './sample-content/stories.ts';
import type { Block, ContentImage } from './sample-content/types.ts';

const reference = (id: string) => ({ _type: 'reference', _ref: id });
const slug = (current: string) => ({ _type: 'slug', current });
const withKeys = <T extends object>(items: T[]) =>
  items.map((item, index) => ({ _key: `k${index}`, ...item }));

const textBlock = (text: string, style = 'normal') => ({
  _type: 'block',
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: 's0', text, marks: [] }],
});

function picture({ src, alt, caption, credit, focus = '50% 50%' }: ContentImage) {
  const [x, y] = focus.split(' ').map((value) => parseFloat(value) / 100);
  return {
    _type: 'picture',
    _sanityAsset: `image@file://.${src}`,
    alt,
    caption,
    credit,
    hotspot: { _type: 'sanity.imageHotspot', x, y, width: 0.3, height: 0.3 },
  };
}

function bodyBlock(block: Block) {
  switch (block.type) {
    case 'paragraph':
      return textBlock(block.text);
    case 'heading':
      return textBlock(block.text, 'h2');
    case 'quote':
      return {
        _type: 'quoteBlock',
        text: block.text,
        source: block.source,
        style: block.style ?? 'plain',
      };
    case 'image':
      return {
        _type: 'pictureBlock',
        image: picture(block.image),
        size: block.size ?? 'column',
      };
  }
}

const documents = [
  ...Object.values(categories).map((category) => ({
    ...category,
    _id: `category-${category.slug}`,
    _type: 'category',
    slug: slug(category.slug),
  })),
  ...Object.values(contributors).map(({ id, name }) => ({ _id: id, _type: 'contributor', name })),
  ...articles.map(({ category, credits, image, body, layout = 'standard', ...article }) => ({
    ...article,
    _id: `article-${article.slug}`,
    _type: 'article',
    slug: slug(article.slug),
    layout,
    category: reference(`category-${category.slug}`),
    credits: withKeys(
      credits.map(({ contributor, role }) => ({
        _type: 'credit',
        contributor: reference(contributor.id),
        role,
      })),
    ),
    image: picture(image),
    body: withKeys(body.map(bodyBlock)),
  })),
  ...stories.map(({ author, chapters, ...story }) => ({
    ...story,
    _id: `story-${story.slug}`,
    _type: 'story',
    slug: slug(story.slug),
    author: reference(author.id),
    chapters: withKeys(
      chapters.map(({ title, paragraphs }) => ({
        _type: 'chapter',
        title,
        text: withKeys(paragraphs.map((text) => textBlock(text))),
      })),
    ),
  })),
  { _id: 'frontPage', _type: 'frontPage', featured: reference(`article-${featuredArticleSlug}`) },
  {
    _id: 'menu',
    _type: 'menu',
    items: withKeys([
      ...Object.values(categories).map((category) => ({
        _type: 'categoryLink',
        category: reference(`category-${category.slug}`),
      })),
      { _type: 'pageLink', page: 'stories' },
      { _type: 'pageLink', page: 'about' },
    ]),
  },
  {
    _id: 'aboutPage',
    _type: 'aboutPage',
    summary: aboutPage.summary,
    image: picture(aboutPage.image),
    text: withKeys(aboutPage.paragraphs.map((text) => textBlock(text))),
    editorialGroup: withKeys(
      aboutPage.editorialGroup.map(({ contributor, title, bio }) => ({
        _type: 'member',
        contributor: reference(contributor.id),
        title,
        bio,
      })),
    ),
  },
];

const folder = 'sample-content';
mkdirSync(folder, { recursive: true });
cpSync('scripts/sample-content/images', `${folder}/images`, { recursive: true });
writeFileSync(
  `${folder}/data.ndjson`,
  documents.map((document) => JSON.stringify(document)).join('\n') + '\n',
);
console.log(`Wrote ${documents.length} documents to ${folder}/`);
