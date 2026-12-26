import type { StructureResolver } from 'sanity/structure';

/** Documents there is exactly one of. The type name is also the document id. */
const singletons = { frontPage: 'Forside', menu: 'Meny', aboutPage: 'Om oss' };

export const isSingleton = (type: string) => type in singletons;

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Innhold')
    .items([
      S.documentTypeListItem('article').title('Artikler'),
      S.documentTypeListItem('story').title('Fortellinger'),
      S.divider(),
      S.documentTypeListItem('category').title('Kategorier'),
      S.documentTypeListItem('contributor').title('Bidragsytere'),
      S.divider(),
      ...Object.entries(singletons).map(([type, title]) =>
        S.listItem()
          .id(type)
          .title(title)
          .schemaType(type)
          .child(S.document().schemaType(type).documentId(type).title(title)),
      ),
    ]);
