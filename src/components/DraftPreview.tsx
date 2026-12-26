'use client';

import { useRouter } from 'next/navigation';
import { VisualEditing } from 'next-sanity/visual-editing/client-component';

/** Shows edits in the preview as they are saved. The default only reacts to the refresh button. */
export function DraftPreview() {
  const router = useRouter();

  return (
    <VisualEditing
      refresh={() => {
        router.refresh();
        return new Promise((resolve) => setTimeout(resolve, 1000));
      }}
    />
  );
}
