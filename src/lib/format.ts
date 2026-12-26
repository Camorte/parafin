const date = new Intl.DateTimeFormat('nb-NO', { dateStyle: 'long', timeZone: 'Europe/Oslo' });

export const formatDate = (iso: string) => date.format(new Date(iso));

/** When the article was last changed, if that was on a later day than it was published. */
export function laterUpdate({
  publishedAt,
  updatedAt,
}: {
  publishedAt: string;
  updatedAt: string;
}) {
  const isLater = new Date(updatedAt) > new Date(publishedAt);
  return isLater && formatDate(updatedAt) !== formatDate(publishedAt) ? updatedAt : undefined;
}
