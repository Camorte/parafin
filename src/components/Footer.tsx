import Link from 'next/link';

import type { Category } from '@/content/types';
import { site } from '@/lib/site';

export function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-10 py-12 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-3xl headline">{site.name}</p>
          <p className="mt-4 max-w-prose leading-relaxed">
            Dette er en prototype. Artiklene, fortellingene, navnene og sitatene er oppdiktet
            eksempelinnhold. Maleriene er ekte og kommer fra Statens Museum for Kunst i København.
          </p>
        </div>
        <nav aria-label="Bunnmeny">
          <ul className="columns-2 md:columns-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/kategori/${category.slug}`}
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-brass"
                >
                  {category.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/fortellinger"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-brass"
              >
                Fortellinger
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
