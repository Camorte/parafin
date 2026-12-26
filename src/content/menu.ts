import { categories } from './categories.ts';
import type { MenuItem } from './types.ts';

export const menu: MenuItem[] = [
  ...Object.values(categories).map(({ slug, title }) => ({
    label: title,
    href: `/kategori/${slug}`,
  })),
  { label: 'Fortellinger', href: '/fortellinger' },
  { label: 'Om oss', href: '/om-oss' },
];
