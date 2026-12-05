import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const ZOOM = 2.6;

/** Full-screen view of a framed print; click or tap the print to zoom into the text. */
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
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={product.name[lang]} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-close" aria-label={t.close} onClick={onClose}>
        ×
      </button>
      <div className={`lb-frame ${product.orientation}`} onClick={(e) => e.stopPropagation()}>
        <div
          className={`lb-view${zoomed ? ' on' : ''}`}
          onPointerMove={follow}
          onPointerDown={follow}
          onClick={() => setZoomed((z) => !z)}
        >
          <img
            src={src}
            alt={product.name[lang]}
            style={{ transformOrigin: origin, transform: zoomed ? `scale(${ZOOM})` : 'none' }}
            onError={() => setSrc(`${base}${product.image}`)}
            draggable="false"
          />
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
