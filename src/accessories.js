// Accessories sold as an option with a frame: they travel in the same parcel, so delivery stays free.
// Prices in dirhams. `art` names the drawing in components/Accessories.jsx.
export const ACCESSORIES = [
  {
    id: 'stand',
    art: 'stand',
    price: 49,
    name: { ar: 'حامل للطاولة', fr: 'Support de table', en: 'Table stand' },
    text: {
      ar: 'ضع إطارك على طاولة أو مكتب أو خزانة، أفقيا أو عموديا.',
      fr: 'Pour poser votre cadre sur une table, un bureau ou une armoire, à l’horizontale ou à la verticale.',
      en: 'Stands your frame on a table, a desk or a cabinet, landscape or portrait.',
    },
  },
  {
    id: 'strips',
    art: 'strips',
    price: 29,
    name: { ar: 'لاصقات تعليق بلا ثقب', fr: 'Fixation murale sans trou', en: 'No-drill wall strips' },
    text: {
      ar: 'علّق إطارك دون ثقب الجدار: 4 أزواج من اللاصقات لكل إطار. للجدران الملساء، وليس لورق الجدران.',
      fr: 'Pour accrocher votre cadre sans percer : 4 paires de languettes adhésives par cadre. Pour mur lisse, pas pour papier peint.',
      en: 'Hang your frame without drilling: 4 pairs of adhesive strips per frame. For smooth walls, not wallpaper.',
    },
  },
  {
    id: 'gift',
    art: 'gift',
    price: 49,
    name: { ar: 'علبة هدية', fr: 'Coffret cadeau', en: 'Gift box' },
    text: {
      ar: 'قدّم إطارك هدية: علبة من الكرتون مع شريط وبطاقة صغيرة.',
      fr: 'Pour offrir votre cadre : une boîte en carton, un ruban et une petite carte.',
      en: 'Give your frame as a present: a cardboard box, a ribbon and a small card.',
    },
  },
];

/** The accessories chosen, as [{ accessory, n }]. extras: { <id>: quantity } */
export const chosen = (extras) => ACCESSORIES.filter((a) => extras[a.id] > 0).map((a) => ({ accessory: a, n: extras[a.id] }));

export const extrasTotal = (extras) => chosen(extras).reduce((sum, { accessory, n }) => sum + accessory.price * n, 0);
