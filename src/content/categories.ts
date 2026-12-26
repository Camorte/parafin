import type { Category } from './types.ts';

export const categories = {
  kunst: {
    slug: 'kunst',
    title: 'Kunst',
    description: 'Malerier, utstillinger og alt det vi ser på uten å vite helt hvorfor.',
  },
  scene: {
    slug: 'scene',
    title: 'Scene',
    description: 'Teater, dans og menneskene som gjør kvelden mulig.',
  },
  musikk: {
    slug: 'musikk',
    title: 'Musikk',
    description: 'Fra korpset i gata til stua der noen setter seg ved pianoet.',
  },
  film: {
    slug: 'film',
    title: 'Film',
    description: 'Lys, mørke og historiene som blir til mellom dem.',
  },
  litteratur: {
    slug: 'litteratur',
    title: 'Litteratur',
    description: 'Om bøker, lesere og det som skjer når de møtes.',
  },
} satisfies Record<string, Category>;
