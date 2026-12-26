import { contributors } from './contributors.ts';
import { images } from './images.ts';
import type { AboutPage } from './types.ts';

export const aboutPage: AboutPage = {
  summary: 'Parafin er et digitalt kulturmagasin, laget av en liten redaksjon.',
  image: images.aftenpassiar,
  paragraphs: [
    'Vi skriver om kunst, scene, musikk, film og litteratur for folk som er nysgjerrige, enten de kan mye fra før eller ikke.',
    'Vi gir også plass til skjønnlitteratur. Under Fortellinger kan du lese noveller, romaner og dikt.',
  ],
  editorialGroup: [
    {
      contributor: contributors.solveig,
      title: 'Ansvarlig redaktør',
      bio: 'Skriver reportasjer og essays, helst om folk som gjør ting sammen.',
    },
    {
      contributor: contributors.jonas,
      title: 'Redaktør for litteratur og fortellinger',
      bio: 'Velger ut det vi publiserer under Fortellinger, og skriver selv.',
    },
    {
      contributor: contributors.amina,
      title: 'Journalist, scene og musikk',
      bio: 'Er oftere i sidekulissene enn i salen.',
    },
    {
      contributor: contributors.tor,
      title: 'Filmkritiker',
      bio: 'Blir sittende til rulleteksten er ferdig.',
    },
    {
      contributor: contributors.ylva,
      title: 'Kunstkritiker',
      bio: 'Skriver om bilder, vær og alt som ligner.',
    },
  ],
};
