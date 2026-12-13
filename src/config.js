// Site settings. Replace the sample values before publishing.

// WhatsApp number in international format, digits only (no +, no spaces).
// Sample number: replace it with the real one.
export const WHATSAPP_NUMBER = '212600000000';

// Prices in dirhams, delivery included. A bundle price applies to any frames ordered together.
export const PRICES = { 1: 149, 2: 249, 3: 339 };
// price before the discount, shown crossed out in the price badge of each frame
export const OLD_PRICE = 199;
// usual delivery price, shown crossed out: delivery is free for the customer
export const DELIVERY_VALUE = 40;
// each frame beyond the largest bundle above
export const EXTRA_FRAME = 110;
// largest quantity offered in the order form
export const MAX_QUANTITY = 5;

// A3 frame, delivery included: offered (and recommended) for the long texts, which have their own
// A3 composition (product.a3). The bundle prices above are for A4 only.
export const A3_PRICE = 229;

/** Total for n frames of the given size, delivery included. */
export function framesPrice(n, size) {
  return size === 'A3' ? n * A3_PRICE : totalPrice(n);
}

/** Total for n A4 frames, delivery included. */
export function totalPrice(n) {
  const sizes = Object.keys(PRICES).map(Number);
  const top = Math.max(...sizes);
  return n <= top ? PRICES[n] : PRICES[top] + (n - top) * EXTRA_FRAME;
}

// Public address of the site, ending with '/'. Used for the share links and their previews.
export const SITE_URL = 'https://www.amineabbaoui.tech/ayat-cadres/';

// Collection layout: cards per page on a computer or tablet (2 rows of 3), and cards added
// by each "show more" on a phone.
export const PAGE_SIZE = 6;
export const PHONE_STEP = 4;

// Language shown on the first visit (the visitor's choice is then remembered).
export const DEFAULT_LANG = 'ar';

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Link to share a frame: a small page that shows its image as preview, then opens the site on it. */
export const shareLink = (product, lang) =>
  `${SITE_URL}p/${product.id}/${lang && lang !== DEFAULT_LANG ? `?lang=${lang}` : ''}`;
