import type { Contributor } from './types.ts';

export const contributors = {
  solveig: { id: 'solveig-myrdal', name: 'Solveig Myrdal' },
  jonas: { id: 'jonas-eikrem', name: 'Jonas Eikrem' },
  amina: { id: 'amina-haugland', name: 'Amina Haugland' },
  tor: { id: 'tor-vestbakk', name: 'Tor Vestbakk' },
  ylva: { id: 'ylva-strandli', name: 'Ylva Strandli' },
} satisfies Record<string, Contributor>;
