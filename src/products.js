// The frames on sale. To add one: put its image in public/ayat/ and add an entry here.
// orientation: 'landscape' (A4 horizontal) or 'portrait' (A4 vertical).
// price: text shown on the card, per language; leave null to show "price to be set".

export const PRODUCTS = [
  {
    id: 'fussilat-53',
    image: 'ayat/fussilat53.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة فصلت · ٥٣',
      fr: 'Sourate Fussilat, verset 53',
      en: 'Surah Fussilat, verse 53',
    },
    price: null,
  },
  {
    id: 'az-zumar-38',
    image: 'ayat/zumar38.jpg',
    orientation: 'portrait',
    name: {
      ar: 'سورة الزمر · ٣٨',
      fr: 'Sourate az-Zumar, verset 38',
      en: 'Surah Az-Zumar, verse 38',
    },
    price: null,
  },
  {
    id: 'al-kahf-110',
    image: 'ayat/kahf110.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة الكهف · ١١٠',
      fr: 'Sourate al-Kahf, verset 110',
      en: 'Surah Al-Kahf, verse 110',
    },
    price: null,
  },
];

// The product shown large on the home section.
export const FEATURED_ID = 'fussilat-53';
