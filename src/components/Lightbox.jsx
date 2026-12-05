import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const ZOOM = 2.6;

/** Full-screen view of a framed print; click or tap it to zoom into the frame and the text. */
export default function Lightbox({ product, lang, t, onClose }) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const closeRef = useRef(null);
  const base = import.meta.env.BASE_URL;
  const [src, setSrc] = useState(`${base}${product.image.replace('ayat/', 'ayat/large/')}`);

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

  // the zoom follows the pointer (mouse hover, or finger drag once zoomed)
  const follow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    // the outer 12% on each side already reaches the edge, so the moulding is easy to see
    const edge = (v) => Math.min(100, Math.max(0, ((v - 0.12) / 0.76) * 100));
    const x = edge((e.clientX - r.left) / r.width);
    const y = edge((e.clientY - r.top) / r.height);
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={product.name[lang]} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-close" aria-label={t.close} onClick={onClose}>
        ×
      </button>
      <div
        className={`lb-stage ${product.orientation}${zoomed ? ' on' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((z) => !z);
        }}
        onPointerMove={follow}
        onPointerDown={follow}
      >
        {/* the whole framed print is zoomed, so the moulding stays visible */}
        <div
          className={`lb-frame ${product.orientation}`}
          style={{ transformOrigin: origin, transform: zoomed ? `scale(${ZOOM})` : 'none' }}
        >
          <div className="lb-view">
            <img src={src} alt={product.name[lang]} onError={() => setSrc(`${base}${product.image}`)} draggable="false" />
          </div>
        </div>
      </div>
      <p className="lb-caption" onClick={(e) => e.stopPropagation()}>
        <span className="lb-name">{product.name.ar}</span>
        <span>{zoomed ? t.zoomOut : t.zoomIn}</span>
      </p>
    </div>,
    document.body,
  );
}
