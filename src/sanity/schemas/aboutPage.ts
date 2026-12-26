import { defineArrayMember, defineField, defineType } from 'sanity';

import { paragraphs } from './blocks';
import { summaryField } from './fields';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Om oss',
  type: 'document',
  fields: [
    summaryField,
    defineField({
      name: 'image',
      title: 'Toppbilde',
      type: 'picture',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'text',
      title: 'Hvem vi er',
      type: 'array',
      of: [paragraphs],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'editorialGroup',
      title: 'Redaksjonen',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'member',
          title: 'Medlem',
          type: 'object',
          fields: [
            defineField({
              name: 'contributor',
              title: 'Hvem',
              type: 'reference',
              to: [{ type: 'contributor' }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'title',
              title: 'Rolle',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'bio', title: 'Kort om personen', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'contributor.name', subtitle: 'title' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Om oss' }) },
});
