import { defineArrayMember, defineField, defineType } from 'sanity';

import { parseVideoUrl } from '../../lib/video';

export const picture = defineType({
  name: 'picture',
  title: 'Bilde',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternativ tekst',
      description: 'Beskriv bildet for dem som ikke kan se det.',
      type: 'string',
      validation: (rule) =>
        rule.custom((alt, { parent }) =>
          (parent as { asset?: object } | undefined)?.asset && !alt
            ? 'Bildet må ha en alternativ tekst.'
            : true,
        ),
    }),
    defineField({ name: 'caption', title: 'Bildetekst', type: 'string' }),
    defineField({ name: 'credit', title: 'Kreditering', type: 'string' }),
  ],
});

const sizeField = defineField({
  name: 'size',
  title: 'Bredde',
  type: 'string',
  options: {
    list: [
      { title: 'Som teksten', value: 'column' },
      { title: 'Bredere enn teksten', value: 'wide' },
    ],
    layout: 'radio',
  },
  initialValue: 'column',
});

export const pictureBlock = defineType({
  name: 'pictureBlock',
  title: 'Bilde',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Bilde',
      type: 'picture',
      validation: (rule) => rule.required().assetRequired(),
    }),
    sizeField,
  ],
  preview: { select: { title: 'image.caption', subtitle: 'image.alt', media: 'image' } },
});

export const videoBlock = defineType({
  name: 'videoBlock',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'Lenke til videoen',
      description: 'Lim inn adressen fra YouTube eller Vimeo.',
      type: 'url',
      validation: (rule) =>
        rule
          .required()
          .custom((url) =>
            !url || parseVideoUrl(url)
              ? true
              : 'Må være en lenke til en video på YouTube eller Vimeo.',
          ),
    }),
    defineField({
      name: 'title',
      title: 'Hva viser videoen?',
      description: 'Vises ikke på siden, men leses opp for dem som bruker skjermleser.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'caption', title: 'Videotekst', type: 'string' }),
    sizeField,
  ],
  preview: {
    select: { title: 'title', url: 'url' },
    prepare: ({ title, url }) => ({
      title: title ?? 'Video',
      subtitle: parseVideoUrl(url ?? '')?.provider ?? 'Mangler lenke',
    }),
  },
});

export const quoteBlock = defineType({
  name: 'quoteBlock',
  title: 'Sitat',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Sitat',
      description: 'Skriv uten anførselstegn. De legges til på siden.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'source', title: 'Hvem sier det?', type: 'string' }),
    defineField({
      name: 'style',
      title: 'Utseende',
      type: 'string',
      options: {
        list: [
          { title: 'Rolig', value: 'plain' },
          { title: 'Uthevet på grønt', value: 'highlighted' },
        ],
        layout: 'radio',
      },
      initialValue: 'plain',
    }),
  ],
  preview: { select: { title: 'text', subtitle: 'source' } },
});

const marks = {
  decorators: [
    { title: 'Fet', value: 'strong' },
    { title: 'Kursiv', value: 'em' },
  ],
  annotations: [
    {
      name: 'link',
      title: 'Lenke',
      type: 'object',
      fields: [
        defineField({
          name: 'href',
          title: 'Adresse',
          type: 'url',
          validation: (rule) =>
            rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
        }),
      ],
    },
  ],
};

export const paragraphs = defineArrayMember({
  type: 'block',
  styles: [{ title: 'Avsnitt', value: 'normal' }],
  lists: [],
  marks,
});

export const richText = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Avsnitt', value: 'normal' },
    { title: 'Mellomtittel', value: 'h2' },
  ],
  lists: [
    { title: 'Punktliste', value: 'bullet' },
    { title: 'Nummerert liste', value: 'number' },
  ],
  marks,
});
