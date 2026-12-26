import { defineArrayMember, defineField, defineType } from 'sanity';

import { richText } from './blocks';
import { languageField, publishedAtField, slugField, summaryField, titleField } from './fields';

const roles = [
  { title: 'Tekst', value: 'tekst' },
  { title: 'Foto', value: 'foto' },
  { title: 'Illustrasjon', value: 'illustrasjon' },
  { title: 'Redaktør', value: 'redaktør' },
];

export const article = defineType({
  name: 'article',
  title: 'Artikkel',
  type: 'document',
  groups: [
    { name: 'content', title: 'Innhold', default: true },
    { name: 'details', title: 'Detaljer' },
  ],
  fields: [
    { ...titleField, group: 'content' },
    { ...summaryField, group: 'content' },
    defineField({
      name: 'image',
      title: 'Toppbilde',
      type: 'picture',
      group: 'content',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'body',
      title: 'Tekst',
      type: 'array',
      group: 'content',
      of: [
        richText,
        defineArrayMember({ type: 'pictureBlock' }),
        defineArrayMember({ type: 'quoteBlock' }),
      ],
      validation: (rule) => rule.required(),
    }),
    { ...slugField, group: 'details' },
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'reference',
      to: [{ type: 'category' }],
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Sjanger',
      type: 'string',
      group: 'details',
      options: { list: ['Essay', 'Reportasje', 'Intervju', 'Anmeldelse', 'Kommentar'] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'credits',
      title: 'Bidragsytere',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          name: 'credit',
          title: 'Bidrag',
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
              name: 'role',
              title: 'Rolle',
              type: 'string',
              options: { list: roles },
              initialValue: 'tekst',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: 'contributor.name', subtitle: 'role' } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    { ...publishedAtField, group: 'details' },
    defineField({
      name: 'updatedAt',
      title: 'Sist oppdatert',
      description: 'Fyll ut når innholdet endres. Ikke nødvendig når du bare retter skrivefeil.',
      type: 'datetime',
      group: 'details',
      validation: (rule) =>
        rule.min(rule.valueOfField('publishedAt')).error('Må være etter publiseringsdatoen.'),
    }),
    defineField({
      name: 'layout',
      title: 'Oppsett',
      type: 'string',
      group: 'details',
      options: {
        list: [
          { title: 'Standard', value: 'standard' },
          { title: 'Stor tittel, for spesielle artikler', value: 'feature' },
        ],
        layout: 'radio',
      },
      initialValue: 'standard',
    }),
    { ...languageField, group: 'details' },
  ],
  orderings: [
    {
      title: 'Nyeste først',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: { select: { title: 'title', subtitle: 'category.title', media: 'image' } },
});
