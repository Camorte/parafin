# Parafin

Prototype of Parafin, a digital cultural magazine.

```bash
npm install
npm run dev
```

The site runs on http://localhost:3333 and Sanity Studio on http://localhost:3333/studio. Sanity
allows port 3333 by default, so keep it.

Checks: `npm test`, `npm run typecheck`, `npm run lint`, `npm run format`.

- Articles, stories, names and quotes in `src/content/` are made-up sample content.
- Pages only read content through `src/lib/content.ts`. It still returns the sample content, and is
  where the Sanity queries go.
- The content types for Sanity are in `src/sanity/schemas/`. `npm run sample-content` writes the
  sample content to a folder that `npx sanity datasets import sample-content production` can load.
- The site is hosted on Netlify, which builds from `main` using `netlify.toml` and `.nvmrc`.
- The public address in the sitemap, canonical links and share images comes from Netlify. Set
  `SITE_URL` to override it.
- `isIndexable` in `src/lib/site.ts` keeps search engines out until there is real content.
- The paintings are public domain works from [Statens Museum for Kunst](https://open.smk.dk).
