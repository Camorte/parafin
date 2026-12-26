import { defineLocations, type PresentationPluginOptions } from 'sanity/presentation';

const locations = (folder: string) =>
  defineLocations({
    select: { title: 'title', slug: 'slug.current' },
    resolve: (doc) => ({
      locations: doc?.slug
        ? [
            { title: doc.title ?? 'Uten tittel', href: `/${folder}/${doc.slug}` },
            { title: 'Forsiden', href: '/' },
          ]
        : [],
    }),
  });

const page = (title: string, href: string) => defineLocations({ locations: [{ title, href }] });

/** Tells the editing tool which pages show a document. */
export const presentation: PresentationPluginOptions = {
  title: 'Forhåndsvisning',
  previewUrl: {
    previewMode: { enable: '/api/draft-mode/enable', disable: '/api/draft-mode/disable' },
  },
  resolve: {
    locations: {
      article: locations('artikler'),
      story: locations('fortellinger'),
      category: locations('kategori'),
      frontPage: page('Forsiden', '/'),
      menu: page('Forsiden', '/'),
      aboutPage: page('Om oss', '/om-oss'),
    },
  },
};
