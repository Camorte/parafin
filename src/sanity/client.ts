import { draftMode } from 'next/headers';
import { createClient, type QueryParams } from 'next-sanity';

import { dataset, projectId } from './project';

export const contentTag = 'sanity';

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-12-01',
  perspective: 'published',
  // Next.js caches the answers, so a second cache would only make them stale.
  useCdn: false,
});

const token = process.env.SANITY_VIEWER_TOKEN;

/** Values the code compares, which must stay free of the hidden click-to-edit markers. */
const choices = new Set(['form', 'layout', 'role', 'size', 'spine', 'style']);

export const draftClient = token
  ? client.withConfig({
      token,
      perspective: 'drafts',
      stega: {
        enabled: true,
        studioUrl: '/studio',
        filter: (props) =>
          !choices.has(String(props.sourcePath.at(-1))) && props.filterDefault(props),
      },
    })
  : undefined;

/** The webhook refreshes this at once. The time limit is a fallback. */
const cached = { next: { tags: [contentTag], revalidate: 300 } };

export const fetchPublished = <Result>(query: string, params: QueryParams = {}) =>
  client.fetch<Result>(query, params, cached);

export async function fetchContent<Result>(query: string, params: QueryParams = {}) {
  const { isEnabled } = await draftMode();
  return isEnabled && draftClient
    ? draftClient.fetch<Result>(query, params, { cache: 'no-store' })
    : fetchPublished<Result>(query, params);
}
