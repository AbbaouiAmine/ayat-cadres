import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import OrderButton from './OrderButton.jsx';
import LoadingImage from './LoadingImage.jsx';
import ShareButton from './ShareButton.jsx';
import { SizeSwitch } from './Collection.jsx';
import { A3_PRICE, PRICES } from '../config.js';
import { bestSize, inSize } from '../sizes.js';

const ZOOM = 2.5;

/**
 * Full-screen view of a framed print. The whole frame always stays visible;
 * a round magnifier follows the mouse (or the finger) and shows the detail,
 * the black moulding included near the edges.
 */
export default function Lightbox({ product: given, lang, t, onClose, onOrder }) {
  // a frame with an A3 composition shows both: A3 and A4, switched here; A4 drawn smaller, as on a wall
  const [paper, setPaper] = useState(() => given.size || bestSize(given));
  const product = given.a3 ? inSize(given, paper) : given;
  const [lens, setLens] = useState(null); // {x, y, w}: pointer position and stage width, in px
  const closeRef = useRef(null);
  const base = import.meta.env.BASE_URL;
  const small = `${base}${product.image}?v=${__BUILD_ID__}`;
  const large = `${base}${product.image.replace('ayat/', 'ayat/large/')}?v=${__BUILD_ID__}`;
  // the small print (usually already loaded by the card) shows first; the large one, for the zoom,
  // replaces it once it has fully arrived, so the view never shows a half-loaded picture
  const [src, setSrc] = useState(small);
  useEffect(() => {
    setSrc(small);
    const img = new Image();
    img.onload = () => setSrc(large);
    img.src = large;
    return () => {
      img.onload = null;
    };
  }, [small, large]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const follow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setLens({
      x: Math.min(r.width, Math.max(0, e.clientX - r.left)),
      y: Math.min(r.height, Math.max(0, e.clientY - r.top)),
      w: r.width,
    });
  };

  const framed = (style) => (
    <div className={`lb-frame ${product.orientation}`} style={style}>
      <div className="lb-view">
        <LoadingImage
          src={src}
          orientation={product.orientation}
          label={style ? null : t.loading}
          alt={style ? '' : product.name[lang]}
          draggable="false"
        />
      </div>
    </div>
  );

  const size = lens && Math.round(Math.min(320, Math.max(150, lens.w * 0.4)));

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={product.name[lang]} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-close" aria-label={t.close} onClick={onClose}>
        ×
      </button>
      <div
        className={`lb-stage ${product.orientation}${given.a3 && paper === 'A4' ? ' smaller' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onPointerMove={follow}
        onPointerDown={follow}
        onPointerLeave={() => setLens(null)}
        onPointerUp={(e) => e.pointerType !== 'mouse' && setLens(null)}
        onPointerCancel={() => setLens(null)}
      >
        {framed()}
        {lens && (
          <div
            className="lb-lens"
            aria-hidden="true"
            style={{ width: size, height: size, left: lens.x - size / 2, top: lens.y - size / 2 }}
          >
            {framed({
              width: lens.w * ZOOM,
              transform: `translate(${size / 2 - lens.x * ZOOM}px, ${size / 2 - lens.y * ZOOM}px)`,
            })}
          </div>
        )}
      </div>
      <p className="lb-caption" onClick={(e) => e.stopPropagation()}>
        <span className="lb-name">{product.name.ar}</span>
        <span>{t.zoomHint}</span>
      </p>
      {given.a3 && (
        <div className="lb-sizes" onClick={(e) => e.stopPropagation()}>
          <SizeSwitch product={given} size={paper} onSize={setPaper} t={t} />
          <span>
            {paper === 'A3' ? `${t.a3Size} · ${A3_PRICE}` : `${t.a4Size} · ${PRICES[1]}`} {t.currency}
          </span>
        </div>
      )}
      <div className="lb-actions" onClick={(e) => e.stopPropagation()}>
        <ShareButton product={product} t={t} lang={lang} />
        {onOrder && (
          // order straight from the enlarged view: the zoom closes and the form opens for this frame
          <OrderButton
            label={t.order}
            onClick={() => {
              onClose();
              onOrder({ product });
            }}
          />
        )}
      </div>
    </div>,
    document.body,
  );
}
