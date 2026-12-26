import { defineField, defineType } from 'sanity';

export const frontPage = defineType({
  name: 'frontPage',
  title: 'Forside',
  type: 'document',
  fields: [
    defineField({
      name: 'featured',
      title: 'Eksklusiv artikkel',
      description: 'Vises i det store banneret øverst på forsiden.',
      type: 'reference',
      to: [{ type: 'article' }],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Forside' }) },
});
