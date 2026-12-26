# Parafin

Prototype of Parafin, a digital cultural magazine. Decisions and open questions are in
[docs/foundation.md](docs/foundation.md).

```bash
npm install
npm run dev
```

Checks: `npm test`, `npm run typecheck`, `npm run lint`, `npm run format`.

- Articles, stories, names and quotes in `src/content/` are made-up sample content.
- Pages only read content through `src/lib/content.ts`, which is where Sanity goes later.
- `SITE_URL` sets the public address used in the sitemap, canonical links and share images.
- `isIndexable` in `src/lib/site.ts` keeps search engines out until there is real content.
- The paintings are public domain works from [Statens Museum for Kunst](https://open.smk.dk).
