// Print sizes: every frame exists in A4; the long texts also have an A3 composition (product.a3),
// recommended for them because the letters are much larger.

/** The size proposed first for a frame. */
export const bestSize = (product) => (product && product.a3 ? 'A3' : 'A4');

/** The frame as shown in the given size: its A3 picture when it has one. */
export const inSize = (product, size) => {
  const a4 = product.a4 || product.image; // kept, so a frame shown in A3 can switch back to A4
  return size === 'A3' && product.a3 ? { ...product, a4, image: product.a3, size: 'A3' } : { ...product, a4, image: a4, size: 'A4' };
};

/** "A4 landscape · black frame" with the size of the order. */
export const formatText = (t, product, size) => t[product.orientation].replace('A4', size);
