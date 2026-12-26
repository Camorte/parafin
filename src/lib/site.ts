export const site = {
  name: 'Parafin',
  description: 'Et digitalt kulturmagasin om kunst, scene, musikk, film og litteratur.',
  /** Set in next.config.ts. */
  url: process.env.SITE_URL ?? 'http://localhost:3333',
  /** Stays off while the site only has sample content. */
  isIndexable: false,
};

/** Next.js replaces openGraph per page instead of merging it, so pages spread this in. */
export const sharedOpenGraph = { siteName: site.name, locale: 'nb_NO' };

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();
