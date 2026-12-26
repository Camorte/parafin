import '../globals.css';

import type { Metadata } from 'next';
import { Literata, Schibsted_Grotesk } from 'next/font/google';
import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';

import { DraftBanner } from '@/components/DraftBanner';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { getMenu } from '@/lib/content';
import { sharedOpenGraph, site } from '@/lib/site';

const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted' });
const literata = Literata({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-literata',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  robots: { index: site.isIndexable, follow: site.isIndexable },
  openGraph: { ...sharedOpenGraph, type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [menu, { isEnabled: isDraft }] = await Promise.all([getMenu(), draftMode()]);

  return (
    <html lang="nb" className={`${schibsted.variable} ${literata.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#innhold"
          className="absolute top-2 left-2 z-20 -translate-y-20 bg-ink px-4 py-3 font-semibold text-white focus:translate-y-0"
        >
          Hopp til innholdet
        </a>
        {isDraft && <DraftBanner />}
        <Header menu={menu} />
        <main id="innhold" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer menu={menu} />
        {isDraft && <VisualEditing />}
      </body>
    </html>
  );
}
