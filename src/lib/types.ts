import type { PortableTextBlock } from 'next-sanity';

export type Category = { slug: string; title: string; description: string };

export type Contributor = { id: string; name: string };

export type Profile = Contributor & { image?: SanityPicture };

/** An image as the queries return it, before the editor's crop is applied. */
export type SanityPicture = {
  alt: string;
  caption?: string;
  credit?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number };
  asset: { url: string; width: number; height: number; lqip?: string };
};

export type ArticleSummary = {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  category: Category;
  publishedAt: string;
  /** Sanity sets this each time the article is published. */
  updatedAt: string;
  image: SanityPicture;
};

export type FeaturedArticle = ArticleSummary & {
  /** Replaces the title in the banner on the front page. */
  bannerTitle?: string;
};

export type Credit = {
  contributor: Contributor;
  role: 'tekst' | 'foto' | 'illustrasjon' | 'redaktør';
};

export type QuoteBlock = {
  _type: 'quoteBlock';
  _key: string;
  text: string;
  source?: string;
  style?: 'plain' | 'highlighted';
};

export type PictureBlock = {
  _type: 'pictureBlock';
  _key: string;
  image: SanityPicture;
  size?: 'column' | 'wide';
};

export type VideoBlock = {
  _type: 'videoBlock';
  _key: string;
  url?: string;
  title?: string;
  caption?: string;
  size?: 'column' | 'wide';
};

export type Article = ArticleSummary & {
  language: string;
  layout?: 'standard' | 'feature';
  credits: Credit[];
  body: (PortableTextBlock | QuoteBlock | PictureBlock | VideoBlock)[];
  recommended: ArticleSummary[];
};

export type StoryForm = 'Novelle' | 'Roman' | 'Dikt' | 'Føljetong';

export type StorySummary = {
  slug: string;
  form: StoryForm;
  title: string;
  summary: string;
  author: Contributor;
  publishedAt: string;
  /** Length of the whole work. Decides how thick its spine is on the shelf. */
  pages: number;
  spine: 'red' | 'green' | 'brass' | 'rose' | 'sky' | 'paper';
};

export type Story = StorySummary & {
  language: string;
  isExcerpt?: boolean;
  chapters: { title?: string; text: PortableTextBlock[] }[];
};

export type MenuItem = { label: string; href: string };

export type AboutPage = {
  summary: string;
  image: SanityPicture;
  text: PortableTextBlock[];
  editorialGroup: { contributor: Profile; title?: string; bio?: string }[];
};
