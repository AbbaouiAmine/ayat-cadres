// The frames on sale. To add one: put its image in public/ayat/ and add an entry here.
// orientation: 'landscape' (A4 horizontal) or 'portrait' (A4 vertical).
// price: text shown on the card, per language; leave null to show "price to be set".

export const PRODUCTS = [
  {
    id: 'al-fatiha',
    image: 'ayat/fatiha.jpg',
    orientation: 'portrait',
    name: {
      ar: 'سورة الفاتحة',
      fr: 'Sourate al-Fatiha',
      en: 'Surah Al-Fatiha',
    },
    price: null,
  },
  {
    id: 'ayat-al-kursi',
    image: 'ayat/kursi255.jpg',
    orientation: 'landscape',
    name: {
      ar: 'آية الكرسي · البقرة ٢٥٥',
      fr: 'Ayat al-Kursi, al-Baqara 255',
      en: 'Ayat al-Kursi, Al-Baqara 255',
    },
    price: null,
  },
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
  {
    id: 'al-baqara-285-286',
    image: 'ayat/baqara285.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة البقرة · ٢٨٥ - ٢٨٦',
      fr: 'Sourate al-Baqara, versets 285-286',
      en: 'Surah Al-Baqara, verses 285-286',
    },
    price: null,
  },
  {
    id: 'al-baqara-201',
    image: 'ayat/baqara201.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة البقرة · ٢٠١',
      fr: 'Sourate al-Baqara, verset 201',
      en: 'Surah Al-Baqara, verse 201',
    },
    price: null,
  },
  {
    id: 'ya-sin-1-12',
    image: 'ayat/yasin.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة يس · ١ - ١٢',
      fr: 'Sourate Ya-Sin, versets 1-12',
      en: 'Surah Ya-Sin, verses 1-12',
    },
    price: null,
  },
  {
    id: 'al-kahf-23-24',
    image: 'ayat/kahf23.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة الكهف · ٢٣ - ٢٤',
      fr: 'Sourate al-Kahf, versets 23-24',
      en: 'Surah Al-Kahf, verses 23-24',
    },
    price: null,
  },
  {
    id: 'al-kafirun',
    image: 'ayat/kafirun.jpg',
    orientation: 'portrait',
    name: {
      ar: 'سورة الكافرون',
      fr: 'Sourate al-Kafirun',
      en: 'Surah Al-Kafirun',
    },
    price: null,
  },
  {
    id: 'an-nas',
    image: 'ayat/nas.jpg',
    orientation: 'portrait',
    name: {
      ar: 'سورة الناس',
      fr: 'Sourate an-Nas',
      en: 'Surah An-Nas',
    },
    price: null,
  },
  {
    id: 'al-alaq',
    image: 'ayat/alaq.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة العلق',
      fr: 'Sourate al-Alaq',
      en: 'Surah Al-Alaq',
    },
    price: null,
  },
  {
    id: 'al-waqia-77-80',
    image: 'ayat/waqia77.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة الواقعة · ٧٧ - ٨٠',
      fr: 'Sourate al-Waqi’a, versets 77-80',
      en: 'Surah Al-Waqi’a, verses 77-80',
    },
    price: null,
  },
  {
    id: 'al-baqara-38',
    image: 'ayat/baqara38.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة البقرة · ٣٨',
      fr: 'Sourate al-Baqara, verset 38',
      en: 'Surah Al-Baqara, verse 38',
    },
    price: null,
  },
  {
    id: 'yusuf-87',
    image: 'ayat/yusuf87.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة يوسف · ٨٧',
      fr: 'Sourate Yusuf, verset 87',
      en: 'Surah Yusuf, verse 87',
    },
    price: null,
  },
  {
    id: 'al-muminun-118',
    image: 'ayat/muminun118.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة المؤمنون · ١١٨',
      fr: 'Sourate al-Mu’minun, verset 118',
      en: 'Surah Al-Mu’minun, verse 118',
    },
    price: null,
  },
];

// The product shown large on the home section.
export const FEATURED_ID = 'fussilat-53';
