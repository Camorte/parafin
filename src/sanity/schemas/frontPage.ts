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
    defineField({
      name: 'bannerTitle',
      title: 'Egen tittel i banneret',
      description:
        'Valgfritt. Erstatter artikkelens tittel, men bare i banneret. Husk å endre eller tømme feltet når du bytter artikkel.',
      type: 'string',
    }),
    defineField({
      name: 'showStories',
      title: 'Vis Fortellinger',
      description:
        'Slå av for å skjule Fortellinger på hele nettstedet: forsiden, menyen, søket og alle sidene med fortellinger. Ingenting blir slettet.',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: { prepare: () => ({ title: 'Forside' }) },
});
