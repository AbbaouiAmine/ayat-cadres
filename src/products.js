// The frames on sale. To add one: put its image in public/ayat/ and add an entry here.
// orientation: 'landscape' (A4 horizontal) or 'portrait' (A4 vertical).
// Every frame has the same price: see PRICES in config.js.
// text: the Arabic text of the print, and keywords: other spellings; both are only used by the search.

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
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ الرَّحْمَٰنِ الرَّحِيمِ مَالِكِ يَوْمِ الدِّينِ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    keywords: 'fatiha fatihah fatiya',
  },
  {
    id: 'ayat-al-kursi',
    image: 'ayat/kursi255.jpg',
    a3: 'ayat/kursi255_a3.jpg',
    orientation: 'landscape',
    name: {
      ar: 'آية الكرسي · البقرة ٢٥٥',
      fr: 'Ayat al-Kursi, al-Baqara 255',
      en: 'Ayat al-Kursi, Al-Baqara 255',
    },
    text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    keywords: 'kursi korsi koursi',
  },
  {
    id: 'an-nur-35',
    image: 'ayat/nur35.jpg',
    a3: 'ayat/nur35_a3.jpg',
    orientation: 'landscape',
    name: {
      ar: 'آية النور · النور ٣٥',
      fr: 'Verset de la Lumière, an-Nur 35',
      en: 'The Verse of Light, An-Nur 35',
    },
    text: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ الْمِصْبَاحُ فِي زُجَاجَةٍ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ يُوقَدُ مِن شَجَرَةٍ مُّبَارَكَةٍ زَيْتُونَةٍ لَّا شَرْقِيَّةٍ وَلَا غَرْبِيَّةٍ يَكَادُ زَيْتُهَا يُضِيءُ وَلَوْ لَمْ تَمْسَسْهُ نَارٌ نُّورٌ عَلَىٰ نُورٍ يَهْدِي اللَّهُ لِنُورِهِ مَن يَشَاءُ وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ',
    keywords: 'nur nour noor سورة النور lumiere light',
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
    text: 'سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ أَوَلَمْ يَكْفِ بِرَبِّكَ أَنَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ',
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
    text: 'وَلَئِن سَأَلْتَهُم مَّنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ لَيَقُولُنَّ اللَّهُ قُلْ أَفَرَأَيْتُم مَّا تَدْعُونَ مِن دُونِ اللَّهِ إِنْ أَرَادَنِيَ اللَّهُ بِضُرٍّ هَلْ هُنَّ كَاشِفَاتُ ضُرِّهِ أَوْ أَرَادَنِي بِرَحْمَةٍ هَلْ هُنَّ مُمْسِكَاتُ رَحْمَتِهِ قُلْ حَسْبِيَ اللَّهُ عَلَيْهِ يَتَوَكَّلُ الْمُتَوَكِّلُونَ',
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
    text: 'فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا',
  },
  {
    id: 'al-baqara-285-286',
    image: 'ayat/baqara285.jpg',
    a3: 'ayat/baqara285_a3.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة البقرة · ٢٨٥ - ٢٨٦',
      fr: 'Sourate al-Baqara, versets 285-286',
      en: 'Surah Al-Baqara, verses 285-286',
    },
    text: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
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
    text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  },
  {
    id: 'ya-sin-1-12',
    image: 'ayat/yasin.jpg',
    a3: 'ayat/yasin_a3.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة يس · ١ - ١٢',
      fr: 'Sourate Ya-Sin, versets 1-12',
      en: 'Surah Ya-Sin, verses 1-12',
    },
    text: 'يس وَالْقُرْآنِ الْحَكِيمِ إِنَّكَ لَمِنَ الْمُرْسَلِينَ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ تَنزِيلَ الْعَزِيزِ الرَّحِيمِ لِتُنذِرَ قَوْمًا مَّا أُنذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ لَقَدْ حَقَّ الْقَوْلُ عَلَىٰ أَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ إِنَّا جَعَلْنَا فِي أَعْنَاقِهِمْ أَغْلَالًا فَهِيَ إِلَى الْأَذْقَانِ فَهُم مُّقْمَحُونَ وَجَعَلْنَا مِن بَيْنِ أَيْدِيهِمْ سَدًّا وَمِنْ خَلْفِهِمْ سَدًّا فَأَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ وَسَوَاءٌ عَلَيْهِمْ أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا يُؤْمِنُونَ إِنَّمَا تُنذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمَٰنَ بِالْغَيْبِ فَبَشِّرْهُ بِمَغْفِرَةٍ وَأَجْرٍ كَرِيمٍ إِنَّا نَحْنُ نُحْيِي الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُّبِينٍ',
    keywords: 'yassine yasin yaseen',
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
    text: 'وَلَا تَقُولَنَّ لِشَيْءٍ إِنِّي فَاعِلٌ ذَٰلِكَ غَدًا إِلَّا أَن يَشَاءَ اللَّهُ وَاذْكُر رَّبَّكَ إِذَا نَسِيتَ وَقُلْ عَسَىٰ أَن يَهْدِيَنِ رَبِّي لِأَقْرَبَ مِنْ هَٰذَا رَشَدًا',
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
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ يَا أَيُّهَا الْكَافِرُونَ لَا أَعْبُدُ مَا تَعْبُدُونَ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    keywords: 'kafiroun kafiroon',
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
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَٰهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ',
    keywords: 'nass naas',
  },
  {
    id: 'al-falaq',
    image: 'ayat/falaq.jpg',
    orientation: 'portrait',
    name: {
      ar: 'سورة الفلق',
      fr: 'Sourate al-Falaq',
      en: 'Surah Al-Falaq',
    },
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    keywords: 'falak falaq mu‘awwidhatayn',
  },
  {
    id: 'al-alaq',
    image: 'ayat/alaq.jpg',
    a3: 'ayat/alaq_a3.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة العلق',
      fr: 'Sourate al-Alaq',
      en: 'Surah Al-Alaq',
    },
    text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ الَّذِي عَلَّمَ بِالْقَلَمِ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ كَلَّا إِنَّ الْإِنسَانَ لَيَطْغَىٰ أَن رَّآهُ اسْتَغْنَىٰ إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ أَرَأَيْتَ الَّذِي يَنْهَىٰ عَبْدًا إِذَا صَلَّىٰ أَرَأَيْتَ إِن كَانَ عَلَى الْهُدَىٰ أَوْ أَمَرَ بِالتَّقْوَىٰ أَرَأَيْتَ إِن كَذَّبَ وَتَوَلَّىٰ أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ فَلْيَدْعُ نَادِيَهُ سَنَدْعُ الزَّبَانِيَةَ كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِب',
    keywords: 'alaq iqra',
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
    text: 'إِنَّهُ لَقُرْآنٌ كَرِيمٌ فِي كِتَابٍ مَّكْنُونٍ لَّا يَمَسُّهُ إِلَّا الْمُطَهَّرُونَ تَنزِيلٌ مِّن رَّبِّ الْعَالَمِينَ',
    keywords: 'waqia waqiah wakia',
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
    text: 'قُلْنَا اهْبِطُوا مِنْهَا جَمِيعًا فَإِمَّا يَأْتِيَنَّكُم مِّنِّي هُدًى فَمَن تَبِعَ هُدَايَ فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ',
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
    text: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ',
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
    text: 'وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ',
  },
  {
    id: 'az-zumar-53',
    image: 'ayat/zumar53.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة الزمر · ٥٣',
      fr: 'Sourate az-Zumar, verset 53',
      en: 'Surah Az-Zumar, verse 53',
    },
    text: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ',
  },
  {
    id: 'at-tawba-38',
    image: 'ayat/tawba38.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة التوبة · ٣٨',
      fr: 'Sourate at-Tawba, verset 38',
      en: 'Surah At-Tawba, verse 38',
    },
    text: 'يَا أَيُّهَا الَّذِينَ آمَنُوا مَا لَكُمْ إِذَا قِيلَ لَكُمُ انفِرُوا فِي سَبِيلِ اللَّهِ اثَّاقَلْتُمْ إِلَى الْأَرْضِ أَرَضِيتُم بِالْحَيَاةِ الدُّنْيَا مِنَ الْآخِرَةِ فَمَا مَتَاعُ الْحَيَاةِ الدُّنْيَا فِي الْآخِرَةِ إِلَّا قَلِيلٌ',
    keywords: 'tawba tawbah bara',
  },
  {
    id: 'at-tawba-40',
    image: 'ayat/tawba40.jpg',
    orientation: 'portrait',
    name: {
      ar: 'سورة التوبة · ٤٠',
      fr: 'Sourate at-Tawba, verset 40',
      en: 'Surah At-Tawba, verse 40',
    },
    text: 'إِلَّا تَنصُرُوهُ فَقَدْ نَصَرَهُ اللَّهُ إِذْ أَخْرَجَهُ الَّذِينَ كَفَرُوا ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا فَأَنزَلَ اللَّهُ سَكِينَتَهُ عَلَيْهِ وَأَيَّدَهُ بِجُنُودٍ لَّمْ تَرَوْهَا وَجَعَلَ كَلِمَةَ الَّذِينَ كَفَرُوا السُّفْلَىٰ وَكَلِمَةُ اللَّهِ هِيَ الْعُلْيَا وَاللَّهُ عَزِيزٌ حَكِيمٌ',
    keywords: 'tawba tawbah bara ghar',
  },
  {
    id: 'at-tawba-51',
    image: 'ayat/tawba51.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة التوبة · ٥١',
      fr: 'Sourate at-Tawba, verset 51',
      en: 'Surah At-Tawba, verse 51',
    },
    text: 'قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ',
    keywords: 'tawba tawbah bara',
  },
  {
    id: 'at-tawba-59',
    image: 'ayat/tawba59.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة التوبة · ٥٩',
      fr: 'Sourate at-Tawba, verset 59',
      en: 'Surah At-Tawba, verse 59',
    },
    text: 'وَلَوْ أَنَّهُمْ رَضُوا مَا آتَاهُمُ اللَّهُ وَرَسُولُهُ وَقَالُوا حَسْبُنَا اللَّهُ سَيُؤْتِينَا اللَّهُ مِن فَضْلِهِ وَرَسُولُهُ إِنَّا إِلَى اللَّهِ رَاغِبُونَ',
    keywords: 'tawba tawbah bara',
  },
  {
    id: 'at-tawba-71',
    image: 'ayat/tawba71.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سورة التوبة · ٧١',
      fr: 'Sourate at-Tawba, verset 71',
      en: 'Surah At-Tawba, verse 71',
    },
    text: 'وَالْمُؤْمِنُونَ وَالْمُؤْمِنَاتُ بَعْضُهُمْ أَوْلِيَاءُ بَعْضٍ يَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنكَرِ وَيُقِيمُونَ الصَّلَاةَ وَيُؤْتُونَ الزَّكَاةَ وَيُطِيعُونَ اللَّهَ وَرَسُولَهُ أُولَٰئِكَ سَيَرْحَمُهُمُ اللَّهُ إِنَّ اللَّهَ عَزِيزٌ حَكِيمٌ',
    keywords: 'tawba tawbah bara',
  },
];

// Hadith prints: same shape and price as the ayat, shown in their own collection.
export const HADITHS = [
  {
    id: 'hadith-niyyat',
    image: 'ayat/hadith_niyyat.jpg',
    orientation: 'landscape',
    name: {
      ar: 'إنما الأعمال بالنيات',
      fr: 'Hadith : les actes ne valent que par les intentions',
      en: 'Hadith: actions are judged by intentions',
    },
    text: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى رواه البخاري ومسلم',
    keywords: 'hadith niyya intention bukhari muslim',
  },
  {
    id: 'hadith-khayr',
    image: 'ayat/hadith_khayr.jpg',
    orientation: 'landscape',
    name: {
      ar: 'فليقل خيرا أو ليصمت',
      fr: 'Hadith : qu’il dise du bien ou qu’il se taise',
      en: 'Hadith: speak good or remain silent',
    },
    text: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ متفق عليه',
    keywords: 'hadith bukhari muslim',
  },
  {
    id: 'hadith-kalima',
    image: 'ayat/hadith_kalima.jpg',
    orientation: 'landscape',
    name: {
      ar: 'الكلمة الطيبة صدقة',
      fr: 'Hadith : la bonne parole est une aumône',
      en: 'Hadith: a good word is charity',
    },
    text: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ متفق عليه',
    keywords: 'hadith sadaqa bukhari muslim',
  },
  {
    id: 'hadith-akhih',
    image: 'ayat/hadith_akhih.jpg',
    orientation: 'landscape',
    name: {
      ar: 'حتى يحب لأخيه ما يحب لنفسه',
      fr: 'Hadith : aimer pour son frère ce qu’on aime pour soi',
      en: 'Hadith: love for your brother what you love for yourself',
    },
    text: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ متفق عليه',
    keywords: 'hadith bukhari muslim',
  },
  {
    id: 'dua-taif',
    image: 'ayat/dua_taif.jpg',
    orientation: 'landscape',
    name: {
      ar: 'دعاء الطائف: إن لم يكن بك علي غضب فلا أبالي',
      fr: 'Invocation de Ta’if : s’Il n’est pas en colère contre moi, peu m’importe',
      en: 'Supplication of Ta’if: if You are not angry with me, I do not mind',
    },
    text: 'اللَّهُمَّ إِلَيْكَ أَشْكُو ضَعْفَ قُوَّتِي وَقِلَّةَ حِيلَتِي وَهَوَانِي عَلَى النَّاسِ يَا أَرْحَمَ الرَّاحِمِينَ أَنْتَ رَبُّ الْمُسْتَضْعَفِينَ وَأَنْتَ رَبِّي إِلَى مَنْ تَكِلُنِي إِلَى بَعِيدٍ يَتَجَهَّمُنِي أَمْ إِلَى عَدُوٍّ مَلَّكْتَهُ أَمْرِي إِنْ لَمْ يَكُنْ بِكَ عَلَيَّ غَضَبٌ فَلَا أُبَالِي وَلَكِنَّ عَافِيَتَكَ هِيَ أَوْسَعُ لِي أَعُوذُ بِنُورِ وَجْهِكَ الَّذِي أَشْرَقَتْ لَهُ الظُّلُمَاتُ وَصَلَحَ عَلَيْهِ أَمْرُ الدُّنْيَا وَالْآخِرَةِ مِنْ أَنْ تُنْزِلَ بِي غَضَبَكَ أَوْ يَحِلَّ عَلَيَّ سَخَطُكَ لَكَ الْعُتْبَى حَتَّى تَرْضَى وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِكَ رواه الطبراني وابن إسحاق في السيرة',
    keywords: 'dua doua taif tabarani sira ibn ishaq',
  },
];

// Adhkar quoted by Ibn al-Qayyim in al-Wabil al-Sayyib: same shape and price, shown in their own collection.
export const ADHKAR = [
  {
    id: 'dhikr-subhan',
    image: 'ayat/dhikr_subhan.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سبحان الله وبحمده سبحان الله العظيم',
      fr: 'Dhikr : Subhan Allah wa bihamdihi, Subhan Allah al-‘Azim',
      en: 'Dhikr: Subhan Allah wa bihamdihi, Subhan Allah al-‘Azim',
    },
    text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ متفق عليه',
    keywords: 'dhikr tasbih subhan bukhari muslim wabil',
  },
  {
    id: 'dhikr-tahlil',
    image: 'ayat/dhikr_tahlil.jpg',
    orientation: 'landscape',
    name: {
      ar: 'لا إله إلا الله وحده لا شريك له',
      fr: 'Dhikr : La ilaha illa Allah wahdahu la sharika lah',
      en: 'Dhikr: La ilaha illa Allah wahdahu la sharika lah',
    },
    text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ متفق عليه',
    keywords: 'dhikr tahlil bukhari muslim wabil',
  },
  {
    id: 'dhikr-istighfar',
    image: 'ayat/dhikr_istighfar.jpg',
    orientation: 'landscape',
    name: {
      ar: 'سيد الاستغفار',
      fr: 'Dhikr : Sayyid al-istighfar',
      en: 'Dhikr: Sayyid al-istighfar',
    },
    text: 'سيد الاستغفار اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ رواه البخاري',
    keywords: 'dhikr istighfar sayyid bukhari wabil',
  },
  {
    id: 'dhikr-bismillah',
    image: 'ayat/dhikr_bismillah.jpg',
    orientation: 'landscape',
    name: {
      ar: 'بسم الله الذي لا يضر مع اسمه شيء',
      fr: 'Dhikr : Bismillah alladhi la yadurru ma‘a ismihi shay’',
      en: 'Dhikr: Bismillah alladhi la yadurru ma‘a ismihi shay’',
    },
    text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ رواه أبو داود والترمذي',
    keywords: 'dhikr bismillah sabah masa abu dawud tirmidhi wabil',
  },
  {
    id: 'dhikr-hawqala',
    image: 'ayat/dhikr_hawqala.jpg',
    orientation: 'landscape',
    name: {
      ar: 'لا حول ولا قوة إلا بالله',
      fr: 'Dhikr : La hawla wa la quwwata illa billah',
      en: 'Dhikr: La hawla wa la quwwata illa billah',
    },
    text: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ متفق عليه',
    keywords: 'dhikr hawqala bukhari muslim wabil',
  },
  {
    id: 'dhikr-kalimat',
    image: 'ayat/dhikr_kalimat.jpg',
    orientation: 'landscape',
    name: {
      ar: 'أعوذ بكلمات الله التامات من شر ما خلق',
      fr: 'Dhikr : A‘udhu bi-kalimati Allah at-tammati min sharri ma khalaq',
      en: 'Dhikr: A‘udhu bi-kalimati Allah at-tammati min sharri ma khalaq',
    },
    text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ رواه مسلم',
    keywords: 'dhikr isti‘adha protection manzil masa muslim wabil',
  },
];

// The product shown large on the home section.
export const FEATURED_ID = 'fussilat-53';
