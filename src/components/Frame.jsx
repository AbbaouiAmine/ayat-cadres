import { useCallback, useState } from 'react';
import Lightbox from './Lightbox.jsx';
import LoadingImage from './LoadingImage.jsx';

/** A print shown in a black frame; clicking it opens the zoomable view. */
export default function Frame({ product, lang, t, onOrder }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button
        type="button"
        className={`frame ${product.orientation}`}
        onClick={() => setOpen(true)}
        aria-label={`${t.enlarge} : ${product.name[lang]}`}
      >
        <LoadingImage
          src={`${import.meta.env.BASE_URL}${product.image}?v=${__BUILD_ID__}`}
          orientation={product.orientation}
          label={t.loading}
          alt=""
          loading="lazy"
        />
        <span className="zoom-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
          </svg>
        </span>
      </button>
      {open && <Lightbox product={product} lang={lang} t={t} onClose={close} onOrder={onOrder} />}
    </>
  );
}
