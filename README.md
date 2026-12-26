# Parafin

Prototype of Parafin, a digital cultural magazine.

```bash
npm install
npm run dev
```

Checks: `npm test`, `npm run typecheck`, `npm run lint`, `npm run format`.

- Articles, stories, names and quotes in `src/content/` are made-up sample content.
- Pages only read content through `src/lib/content.ts`, which is where Sanity goes later.
- The site is hosted on Netlify, which builds from `main` using `netlify.toml` and `.nvmrc`.
- The public address in the sitemap, canonical links and share images comes from Netlify. Set
  `SITE_URL` to override it.
- `isIndexable` in `src/lib/site.ts` keeps search engines out until there is real content.
- The paintings are public domain works from [Statens Museum for Kunst](https://open.smk.dk).
