# Parafin

Prototype of Parafin, a digital cultural magazine.

```bash
npm install
npm run dev
```

The site runs on http://localhost:3333 and Sanity Studio on http://localhost:3333/studio. Sanity
allows port 3333 by default, so keep it.

Checks: `npm test`, `npm run typecheck`, `npm run lint`, `npm run format`.

- Content comes from Sanity. Pages only read it through `src/lib/content.ts`. The queries are in
  `src/sanity/queries.ts` and the content types in `src/sanity/schemas/`.
- Content is cached. A signed Sanity webhook to `/api/revalidate` refreshes it when something is
  published. Without the webhook, changes show within about five minutes.
- Previewing drafts needs `SANITY_VIEWER_TOKEN`, and the webhook needs `SANITY_REVALIDATE_SECRET`.
  See `.env.example`. The site works without them.
- `npm run sample-content` writes made-up sample content to a folder that
  `npx sanity datasets import sample-content/data.ndjson --dataset production`
  can load into an empty dataset.
- The site is hosted on Netlify, which builds from `main` using `netlify.toml` and `.nvmrc`.
- The public address in the sitemap, canonical links and share images comes from Netlify. Set
  `SITE_URL` to override it.
- `isIndexable` in `src/lib/site.ts` keeps search engines out until there is real content.
- The paintings are public domain works from [Statens Museum for Kunst](https://open.smk.dk).
