import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from 'sanity/presentation';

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

const bySlug = (type: string) => `_type == "${type}" && slug.current == $slug`;

/** Tells the editing tool which pages show a document, and which document a page shows. */
export const presentation: PresentationPluginOptions = {
  title: 'Forhåndsvisning',
  previewUrl: {
    previewMode: { enable: '/api/draft-mode/enable', disable: '/api/draft-mode/disable' },
  },
  resolve: {
    mainDocuments: defineDocuments([
      { route: '/', filter: '_id == "frontPage"' },
      { route: '/om-oss', filter: '_id == "aboutPage"' },
      { route: '/artikler/:slug', filter: bySlug('article') },
      { route: '/fortellinger/:slug', filter: bySlug('story') },
      { route: '/kategori/:slug', filter: bySlug('category') },
    ]),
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
