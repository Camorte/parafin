import { defineField, defineType } from 'sanity';

export const contributor = defineType({
  name: 'contributor',
  title: 'Bidragsyter',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Navn',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'name' } },
});
