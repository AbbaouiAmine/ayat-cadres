import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import OrderButton from './OrderButton.jsx';

const ZOOM = 2.5;

/**
 * Full-screen view of a framed print. The whole frame always stays visible;
 * a round magnifier follows the mouse (or the finger) and shows the detail,
 * the black moulding included near the edges.
 */
export default function Lightbox({ product, lang, t, onClose, onOrder }) {
  const [lens, setLens] = useState(null); // {x, y, w}: pointer position and stage width, in px
  const closeRef = useRef(null);
  const base = import.meta.env.BASE_URL;
  const [src, setSrc] = useState(`${base}${product.image.replace('ayat/', 'ayat/large/')}?v=${__BUILD_ID__}`);
  const fallback = () => setSrc(`${base}${product.image}?v=${__BUILD_ID__}`);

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
        <img src={src} alt={style ? '' : product.name[lang]} onError={fallback} draggable="false" />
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
        className={`lb-stage ${product.orientation}`}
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
      {onOrder && (
        // order straight from the enlarged view: the zoom closes and the form opens for this frame
        <div onClick={(e) => e.stopPropagation()}>
          <OrderButton
            label={t.order}
            onClick={() => {
              onClose();
              onOrder({ product });
            }}
          />
        </div>
      )}
    </div>,
    document.body,
  );
}
