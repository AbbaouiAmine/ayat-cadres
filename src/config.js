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

/** Total for n frames, delivery included. */
export function totalPrice(n) {
  const sizes = Object.keys(PRICES).map(Number);
  const top = Math.max(...sizes);
  return n <= top ? PRICES[n] : PRICES[top] + (n - top) * EXTRA_FRAME;
}

// Language shown on the first visit (the visitor's choice is then remembered).
export const DEFAULT_LANG = 'ar';

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
