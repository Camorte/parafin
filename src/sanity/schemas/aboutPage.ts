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
              title: 'Rolle på denne siden',
              description: 'Valgfritt. Uten dette brukes rollen fra bidragsyteren.',
              type: 'string',
            }),
            defineField({
              name: 'bio',
              title: 'Tekst på denne siden',
              description: 'Valgfritt. Uten dette brukes beskrivelsen fra bidragsyteren.',
              type: 'text',
              rows: 2,
            }),
          ],
          preview: {
            select: {
              name: 'contributor.name',
              title: 'title',
              role: 'contributor.role',
              media: 'contributor.image',
            },
            prepare: ({ name, title, role, media }) => ({
              title: name,
              subtitle: title ?? role,
              media,
            }),
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Om oss' }) },
});
