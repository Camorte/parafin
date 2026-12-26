import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Fant ikke siden' };

export default function NotFound() {
  return (
    <div className="shell py-20">
      <h1 className="text-5xl headline sm:text-6xl">Fant ikke siden</h1>
      <p className="mt-4 max-w-xl text-xl">
        Adressen kan være feil, eller siden kan være flyttet. Prøv å søke, eller{' '}
        <Link href="/" className="underline underline-offset-4">
          gå til forsiden
        </Link>
        .
      </p>
    </div>
  );
}
