import { defineField, defineType } from 'sanity';

import { slugField, titleField } from './fields';

export const category = defineType({
  name: 'category',
  title: 'Kategori',
  type: 'document',
  fields: [
    titleField,
    slugField,
    defineField({
      name: 'description',
      title: 'Beskrivelse',
      description: 'Vises øverst på kategorisiden og i søkeresultater.',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'description' } },
});
