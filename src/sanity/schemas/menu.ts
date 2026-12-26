import { defineArrayMember, defineField, defineType } from 'sanity';

const labelField = defineField({
  name: 'label',
  title: 'Annet navn i menyen',
  description: 'Valgfritt. Uten dette brukes navnet på siden.',
  type: 'string',
});

const pages = [
  { title: 'Fortellinger', value: 'stories' },
  { title: 'Om oss', value: 'about' },
];

export const menu = defineType({
  name: 'menu',
  title: 'Meny',
  type: 'document',
  fields: [
    defineField({
      name: 'items',
      title: 'Lenker',
      description: 'Dra for å endre rekkefølgen.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'categoryLink',
          title: 'Kategori',
          type: 'object',
          fields: [
            defineField({
              name: 'category',
              title: 'Kategori',
              type: 'reference',
              to: [{ type: 'category' }],
              validation: (rule) => rule.required(),
            }),
            labelField,
          ],
          preview: {
            select: { label: 'label', title: 'category.title' },
            prepare: ({ label, title }) => ({ title: label ?? title, subtitle: 'Kategori' }),
          },
        }),
        defineArrayMember({
          name: 'pageLink',
          title: 'Side',
          type: 'object',
          fields: [
            defineField({
              name: 'page',
              title: 'Side',
              type: 'string',
              options: { list: pages },
              validation: (rule) => rule.required(),
            }),
            labelField,
          ],
          preview: {
            select: { label: 'label', page: 'page' },
            prepare: ({ label, page }) => ({
              title: label ?? pages.find(({ value }) => value === page)?.title,
              subtitle: 'Side',
            }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: 'Meny' }) },
});
