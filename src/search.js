// Search in the collection: surah names (ar, fr, en), verse numbers, words of the ayah, other spellings.
// Both the query and the texts are simplified the same way, so that the search ignores
// tashkeel, the forms of alif, ta marbuta, accents, case, spaces and punctuation.

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function simplify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // Latin accents
    .replace(/[ً-ٰٟۖ-ۭـ]/g, '') // tashkeel, small letters, tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[٠-٩]/g, (d) => AR_DIGITS.indexOf(d))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, ''); // spaces, dashes, apostrophes, dots
}

const haystack = new WeakMap();

function textOf(product) {
  if (!haystack.has(product)) {
    const { name, text = '', keywords = '' } = product;
    haystack.set(product, simplify([name.ar, name.fr, name.en, text, keywords].join(' ')));
  }
  return haystack.get(product);
}

/** Products matching every word of the query (all products when the query is empty). */
export function searchProducts(products, query) {
  const words = query.split(/\s+/).map(simplify).filter(Boolean);
  if (!words.length) return products;
  return products.filter((p) => words.every((w) => textOf(p).includes(w)));
}
