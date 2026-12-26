export type Video = { provider: 'YouTube' | 'Vimeo'; embedUrl: string };

const youtubePath = /^\/(?:embed|shorts|live|v)\/([\w-]+)/;
/** Unlisted videos have a second code after the number, and don't play without it. */
const vimeoPath =
  /^\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/|showcase\/\d+\/video\/)?(\d+)(?:\/(\w+))?\/?$/;

function youtubeId({ hostname, pathname, searchParams }: URL) {
  if (hostname === 'youtu.be') return pathname.split('/')[1];
  return searchParams.get('v') ?? pathname.match(youtubePath)?.[1];
}

/** Both players run in the mode that tracks viewers the least. */
export function parseVideoUrl(value: string): Video | null {
  if (!URL.canParse(value)) return null;
  const url = new URL(value);
  url.hostname = url.hostname.replace(/^(www|m|player)\./, '');

  if (['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(url.hostname)) {
    const id = youtubeId(url);
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    return { provider: 'YouTube', embedUrl: `https://www.youtube-nocookie.com/embed/${id}` };
  }

  if (url.hostname === 'vimeo.com') {
    const [, id, pathCode] = url.pathname.match(vimeoPath) ?? [];
    if (!id) return null;
    const embed = new URL(`https://player.vimeo.com/video/${id}?dnt=1`);
    const code = pathCode ?? url.searchParams.get('h');
    if (code) embed.searchParams.set('h', code);
    return { provider: 'Vimeo', embedUrl: embed.toString() };
  }

  return null;
}
