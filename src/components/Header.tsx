'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import type { Category } from '@/content/types';
import { site } from '@/lib/site';

import { SearchForm } from './SearchForm';

export function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const isOpen = openOnPath === pathname;

  const links = [
    ...categories.map((category) => ({
      href: `/kategori/${category.slug}`,
      label: category.title,
    })),
    { href: '/fortellinger', label: 'Fortellinger' },
  ];

  return (
    <header
      className="border-b-2 border-ink"
      onKeyDown={(event) => event.key === 'Escape' && setOpenOnPath(null)}
    >
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 lg:flex-nowrap">
        <Link href="/" className="py-4 text-2xl headline whitespace-nowrap sm:text-3xl">
          {site.name}
        </Link>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="hovedmeny"
          onClick={() => setOpenOnPath(isOpen ? null : pathname)}
          className="min-h-11 cursor-pointer border-2 border-ink px-4 font-semibold lg:hidden"
        >
          {isOpen ? 'Lukk' : 'Meny'}
        </button>
        <div
          id="hovedmeny"
          className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col gap-4 pb-6 lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pb-0`}
        >
          <nav aria-label="Hovedmeny">
            <ul className="flex flex-col lg:flex-row lg:gap-1">
              {links.map((link) => {
                const isCurrent = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className="flex min-h-11 items-center px-3 text-lg font-medium hover:bg-brass aria-[current]:bg-brass max-lg:-mx-3 lg:text-base"
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <SearchForm id="sok-meny" label="Søk fra menyen" />
        </div>
      </div>
    </header>
  );
}
