// Helpers for Unsplash-hosted photos: ask the CDN for the size the layout needs
// instead of always downloading the 800px original.
const isUnsplash = (url) => typeof url === 'string' && url.startsWith('https://images.unsplash.com/');

// Our own photos live in public/images/products as name-480.webp and name-960.webp.
// Data files refer to them as 'images/products/name-{w}.webp'.
const LOCAL_WIDTHS = [480, 960];
const isLocalSet = (url) => typeof url === 'string' && url.includes('{w}');
const pickLocal = (url, width) =>
  url.replace('{w}', String(LOCAL_WIDTHS.find((w) => w >= width) || LOCAL_WIDTHS[LOCAL_WIDTHS.length - 1]));

export const sized = (url, width, quality = 75) => {
  if (isLocalSet(url)) return pickLocal(url, width);
  if (!isUnsplash(url)) return url;
  const u = new URL(url);
  u.searchParams.set('auto', 'format');
  u.searchParams.set('fit', 'crop');
  u.searchParams.set('w', String(width));
  u.searchParams.set('q', String(quality));
  return u.toString();
};

export const srcSet = (url, widths = [400, 640, 960]) => {
  if (isLocalSet(url)) return LOCAL_WIDTHS.map((w) => `${url.replace('{w}', String(w))} ${w}w`).join(', ');
  return isUnsplash(url) ? widths.map((w) => `${sized(url, w)} ${w}w`).join(', ') : undefined;
};

// Props for a responsive <img>: smallest default src, a srcset and the layout's sizes hint.
export const responsiveImg = (url, sizes, widths) => ({
  src: sized(url, isLocalSet(url) ? LOCAL_WIDTHS[0] : widths ? widths[0] : 400),
  srcSet: srcSet(url, widths),
  sizes,
  decoding: 'async',
});
