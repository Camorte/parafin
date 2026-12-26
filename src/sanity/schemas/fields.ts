import { defineField } from 'sanity';

export const titleField = defineField({
  name: 'title',
  title: 'Tittel',
  type: 'string',
  validation: (rule) => rule.required(),
});

export const slugField = defineField({
  name: 'slug',
  title: 'Nettadresse',
  description: 'Siste del av adressen til siden. Lenker slutter å virke hvis den endres senere.',
  type: 'slug',
  options: { source: 'title', maxLength: 96 },
  validation: (rule) => rule.required(),
});

export const summaryField = defineField({
  name: 'summary',
  title: 'Ingress',
  description: 'Vises under tittelen, i lister og i søkeresultater. Skal kunne leses alene.',
  type: 'text',
  rows: 3,
  validation: (rule) => [rule.required(), rule.max(200).warning('Bør være under 200 tegn.')],
});

export const publishedAtField = defineField({
  name: 'publishedAt',
  title: 'Publiseringsdato',
  description: 'Datoen leserne ser. Teksten blir synlig når du trykker på publiser.',
  type: 'datetime',
  initialValue: () => new Date().toISOString(),
  validation: (rule) => rule.required(),
});

export const languageField = defineField({
  name: 'language',
  title: 'Språk',
  type: 'string',
  initialValue: 'nb',
  hidden: true,
  readOnly: true,
});
