export type Category = {
  slug: string;
  title: string;
  description: string;
};

export type Contributor = {
  id: string;
  name: string;
};

export type Credit = {
  contributor: Contributor;
  role: 'tekst' | 'foto' | 'illustrasjon' | 'redaktør';
};

export type ContentImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  /** CSS object-position, so the subject survives a wide crop. */
  focus?: string;
};

export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; source?: string; style?: 'plain' | 'highlighted' }
  | { type: 'image'; image: ContentImage; size?: 'column' | 'wide' };

export type Article = {
  slug: string;
  language: 'nb';
  /** How the top of the page is laid out. Defaults to 'standard'. */
  layout?: 'standard' | 'feature';
  kind: 'Essay' | 'Reportasje' | 'Intervju' | 'Anmeldelse' | 'Kommentar';
  title: string;
  summary: string;
  category: Category;
  credits: Credit[];
  publishedAt: string;
  /** Set by an editor when the content changes, not on every save. */
  updatedAt?: string;
  image: ContentImage;
  body: Block[];
};

export type StoryForm = 'Novelle' | 'Roman' | 'Dikt' | 'Føljetong';

export type Story = {
  slug: string;
  language: 'nb';
  form: StoryForm;
  title: string;
  summary: string;
  author: Contributor;
  publishedAt: string;
  /** Length of the whole work. Decides how thick its spine is on the shelf. */
  pages: number;
  isExcerpt: boolean;
  spine: 'red' | 'green' | 'brass' | 'rose' | 'sky' | 'paper';
  chapters: { title?: string; paragraphs: string[] }[];
};

export type MenuItem = { label: string; href: string };

export type AboutPage = {
  summary: string;
  image: ContentImage;
  paragraphs: string[];
  editorialGroup: { contributor: Contributor; title: string; bio: string }[];
};
