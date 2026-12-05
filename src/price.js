import { PRICES } from './config.js';

/** Fills {1}, {2}, {3}… in a text with the bundle prices. */
export const withPrices = (text) => text.replace(/\{(\d+)\}/g, (m, n) => (PRICES[n] ?? m).toString());
