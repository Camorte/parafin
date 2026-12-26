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
    defineField({
      name: 'role',
      title: 'Rolle',
      description: 'Valgfritt. For eksempel redaktør, skribent eller fotograf.',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Beskrivelse',
      description: 'Valgfritt. Kort om personen.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Bilde',
      description: 'Valgfritt. Uten bilde vises en nøytral figur.',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'image' } },
});
