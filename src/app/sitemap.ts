import type { MetadataRoute } from 'next';

import { getArticles, getCategories, getStories } from '@/lib/content';
import { laterUpdate } from '@/lib/format';
import { absoluteUrl } from '@/lib/site';
import { toImage } from '@/sanity/picture';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories, stories] = await Promise.all([
    getArticles(),
    getCategories(),
    getStories(),
  ]);

  return [
    { url: absoluteUrl('/') },
    ...categories.map(({ slug }) => ({ url: absoluteUrl(`/kategori/${slug}`) })),
    { url: absoluteUrl('/fortellinger') },
    { url: absoluteUrl('/om-oss') },
    ...articles.map((article) => ({
      url: absoluteUrl(`/artikler/${article.slug}`),
      lastModified: laterUpdate(article) ?? article.publishedAt,
      images: [toImage(article.image).src.replaceAll('&', '&amp;')],
    })),
    ...stories.map((story) => ({
      url: absoluteUrl(`/fortellinger/${story.slug}`),
      lastModified: story.publishedAt,
    })),
  ];
}
