// Helpers for Unsplash-hosted photos: ask the CDN for the size the layout needs
// instead of always downloading the 800px original.
const isUnsplash = (url) => typeof url === 'string' && url.startsWith('https://images.unsplash.com/');

export const sized = (url, width, quality = 75) => {
  if (!isUnsplash(url)) return url;
  const u = new URL(url);
  u.searchParams.set('auto', 'format');
  u.searchParams.set('fit', 'crop');
  u.searchParams.set('w', String(width));
  u.searchParams.set('q', String(quality));
  return u.toString();
};

export const srcSet = (url, widths = [400, 640, 960]) =>
  isUnsplash(url) ? widths.map((w) => `${sized(url, w)} ${w}w`).join(', ') : undefined;

// Props for a responsive <img>: smallest default src, a srcset and the layout's sizes hint.
export const responsiveImg = (url, sizes, widths) => ({
  src: sized(url, widths ? widths[0] : 400),
  srcSet: srcSet(url, widths),
  sizes,
  decoding: 'async',
});
