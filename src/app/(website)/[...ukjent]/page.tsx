import { notFound } from 'next/navigation';

/** Sends unknown addresses to not-found.tsx, which needs the website layout. */
export default function UnknownPage() {
  notFound();
}
