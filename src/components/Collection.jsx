import { useMemo, useState } from 'react';
import { searchProducts } from '../search.js';
import { withPrices } from '../price.js';
import { OLD_PRICE, PRICES } from '../config.js';
import Frame from './Frame.jsx';
import OrderButton from './OrderButton.jsx';
import ShareButton from './ShareButton.jsx';

/** Round price badge, at the bottom left of the card text, next to the order button: the old price crossed out above the current one. */
function PriceTag({ t }) {
  return (
    <span className="tag" dir="ltr">
      <s>{OLD_PRICE}</s>
      <b>{PRICES[1]}</b>
      <small>{t.currency}</small>
    </span>
  );
}

function ProductCard({ product, t, lang, onOrder }) {
  const format = t[product.orientation];
  const meta = lang === 'ar' ? format : `${product.name[lang]} · ${format}`;
  return (
    <article className="card" id={`f-${product.id}`}>
      <div className="wall">
        <Frame product={product} lang={lang} t={t} onOrder={onOrder} />
      </div>
      <div className="body">
        <h3 className="ayah-name">{product.name.ar}</h3>
        <div className="meta">{meta}</div>
        <div className="buy">
          <PriceTag t={t} />
          <div className="acts">
            <ShareButton product={product} t={t} lang={lang} />
            <OrderButton label={t.buy} onClick={() => onOrder({ product })} />
          </div>
        </div>
      </div>
    </article>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

/**
 * A collection of frames: the ayat, or the hadiths.
 * custom: show the "your own text" card at the end; search: show the search field (ayat only).
 */
export default function Collection({ id, items, title, text, custom, search, t, lang, onOrder }) {
  const [query, setQuery] = useState('');
  const found = useMemo(() => searchProducts(items, query), [items, query]);
  const searching = query.trim() !== '';
  return (
    <section id={id}>
      <div className="wrap">
        <h2>{title}</h2>
        <p className="sub">{text}</p>
        <p className="offer">{withPrices(t.offers)}</p>
        {search && (
          <>
            <div className="search-row">
              <div className="search" role="search">
                <SearchIcon />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  enterKeyHint="search"
                />
                {searching && (
                  <button
                    type="button"
                    className="clear"
                    onClick={() => setQuery('')}
                    aria-label={t.searchClear}
                  >
                    ×
                  </button>
                )}
              </div>
              {/* how many frames there are, or how many match the search */}
              <p className="count" aria-live="polite">
                <span>{searching ? t.searchResults : t.searchTotal}</span> <b>{found.length}</b>
              </p>
            </div>
            <p className="results">{searching && !found.length && t.searchNone}</p>
          </>
        )}
        <div className="grid">
          {found.map((p) => (
            <ProductCard key={p.id} product={p} t={t} lang={lang} onOrder={onOrder} />
          ))}
          {custom && (
            <article className="card custom">
              <div className="wall">
                <p>
                  <span className="orn" aria-hidden="true">
                    ﴿ ... ﴾
                  </span>
                  {t.customTitle}
                </p>
              </div>
              <div className="body">
                <h3>{t.customName}</h3>
                <div className="buy">
                  <PriceTag t={t} />
                  <OrderButton label={t.customButton} onClick={() => onOrder({ custom: true })} ghost />
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
