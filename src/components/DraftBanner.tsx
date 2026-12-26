export function DraftBanner() {
  return (
    <p className="bg-night px-4 py-2 text-center text-white">
      Du ser på utkast som ikke er publisert.{' '}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a route, not a page */}
      <a href="/api/draft-mode/disable" className="underline underline-offset-4">
        Vis den publiserte siden
      </a>
    </p>
  );
}
