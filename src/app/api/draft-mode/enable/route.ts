import { defineEnableDraftMode } from 'next-sanity/draft-mode';

import { draftClient } from '@/sanity/client';

export const GET = draftClient
  ? defineEnableDraftMode({ client: draftClient }).GET
  : () => new Response('SANITY_VIEWER_TOKEN mangler, så utkast kan ikke vises.', { status: 503 });
