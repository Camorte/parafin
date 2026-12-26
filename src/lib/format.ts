const date = new Intl.DateTimeFormat('nb-NO', { dateStyle: 'long', timeZone: 'Europe/Oslo' });

export const formatDate = (iso: string) => date.format(new Date(iso));
