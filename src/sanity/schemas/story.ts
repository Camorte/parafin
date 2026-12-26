import { defineArrayMember, defineField, defineType } from 'sanity';

import { paragraphs } from './blocks';
import { languageField, publishedAtField, slugField, summaryField, titleField } from './fields';

export const story = defineType({
  name: 'story',
  title: 'Fortelling',
  type: 'document',
  fields: [
    titleField,
    slugField,
    defineField({
      name: 'form',
      title: 'Sjanger',
      type: 'string',
      options: { list: ['Novelle', 'Roman', 'Dikt', 'Føljetong'], layout: 'radio' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Forfatter',
      type: 'reference',
      to: [{ type: 'contributor' }],
      validation: (rule) => rule.required(),
    }),
    summaryField,
    defineField({
      name: 'chapters',
      title: 'Kapitler',
      description: 'En novelle trenger bare ett kapittel, og det kan stå uten tittel.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'chapter',
          title: 'Kapittel',
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Tittel', type: 'string' }),
            defineField({
              name: 'text',
              title: 'Tekst',
              type: 'array',
              of: [paragraphs],
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'title' },
            prepare: ({ title }) => ({ title: title ?? 'Uten tittel' }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'isExcerpt',
      title: 'Dette er et utdrag',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'pages',
      title: 'Antall sider',
      description: 'Lengden på hele verket. Bestemmer hvor tykk bokryggen blir.',
      type: 'number',
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'spine',
      title: 'Farge på bokryggen',
      type: 'string',
      options: {
        list: [
          { title: 'Rød', value: 'red' },
          { title: 'Grønn', value: 'green' },
          { title: 'Gul', value: 'brass' },
          { title: 'Rosa', value: 'rose' },
          { title: 'Blå', value: 'sky' },
          { title: 'Hvit', value: 'paper' },
        ],
      },
      initialValue: 'red',
      validation: (rule) => rule.required(),
    }),
    publishedAtField,
    languageField,
  ],
  preview: {
    select: { title: 'title', form: 'form', author: 'author.name' },
    prepare: ({ title, form, author }) => ({
      title,
      subtitle: [form, author].filter(Boolean).join(', '),
    }),
  },
});
