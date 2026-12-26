import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

import { contentTag } from '@/sanity/client';

/** Sanity calls this when something is published. */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: 'Missing secret' }, { status: 503 });

  const { isValidSignature } = await parseBody(request, secret, true);
  if (!isValidSignature) return Response.json({ message: 'Invalid signature' }, { status: 401 });

  revalidateTag(contentTag, { expire: 0 });
  return Response.json({ revalidated: true });
}
