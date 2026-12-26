import { toSocialImage } from '@/sanity/picture';

import { laterUpdate } from './format';
import { absoluteUrl, site } from './site';
import type { Article, Story, StoryForm } from './types';

const publisher = { '@type': 'Organization', name: site.name, url: site.url };

export const websiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  description: site.description,
  url: site.url,
  inLanguage: 'nb',
  publisher,
});

export const articleJsonLd = (article: Article) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.title,
  description: article.summary,
  image: [toSocialImage(article.image).url],
  datePublished: article.publishedAt,
  dateModified: laterUpdate(article) ?? article.publishedAt,
  inLanguage: article.language,
  articleSection: article.category.title,
  mainEntityOfPage: absoluteUrl(`/artikler/${article.slug}`),
  author: article.credits
    .filter((credit) => credit.role === 'tekst')
    .map((credit) => ({ '@type': 'Person', name: credit.contributor.name })),
  publisher,
});

const storyTypes: Record<StoryForm, string> = {
  Novelle: 'ShortStory',
  Roman: 'Book',
  Dikt: 'CreativeWork',
  Føljetong: 'CreativeWork',
};

export const storyJsonLd = (story: Story) => ({
  '@context': 'https://schema.org',
  '@type': storyTypes[story.form],
  name: story.title,
  description: story.summary,
  genre: story.form,
  datePublished: story.publishedAt,
  inLanguage: story.language,
  url: absoluteUrl(`/fortellinger/${story.slug}`),
  author: { '@type': 'Person', name: story.author.name },
  publisher,
});

export const breadcrumbJsonLd = (crumbs: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
});
