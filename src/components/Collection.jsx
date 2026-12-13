import { useEffect, useMemo, useRef, useState } from 'react';
import { searchProducts } from '../search.js';
import { withPrices } from '../price.js';
import { A3_PRICE, OLD_PRICE, PRICES, PAGE_SIZE, PHONE_STEP } from '../config.js';
import { bestSize, formatText, inSize } from '../sizes.js';
import Frame from './Frame.jsx';
import OrderButton from './OrderButton.jsx';
import ShareButton from './ShareButton.jsx';

/** Round price badge, at the bottom left of the card text, next to the order button: the old price crossed out above the current one. */
function PriceTag({ t, size = 'A4' }) {
  return (
    <span className="tag" dir="ltr">
      {size === 'A4' && <s>{OLD_PRICE}</s>}
      <b>{size === 'A3' ? A3_PRICE : PRICES[1]}</b>
      <small>{t.currency}</small>
    </span>
  );
}

/** A4 / A3 choice, for the frames that have an A3 composition; the recommended size comes first. */
export function SizeSwitch({ product, size, onSize, t }) {
  if (!product.a3) return null;
  return (
    <div className="sizes" role="radiogroup" aria-label={t.sizeLabel}>
      {['A3', 'A4'].map((s) => (
        <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => onSize(s)}>
          <b>{s}</b>
          {s === bestSize(product) && <small>{t.recommended}</small>}
        </button>
      ))}
    </div>
  );
}

function ProductCard({ product, t, lang, onOrder }) {
  const [size, setSize] = useState(() => bestSize(product));
  const sized = inSize(product, size);
  const format = formatText(t, product, size);
  const meta = lang === 'ar' ? format : `${product.name[lang]} · ${format}`;
  return (
    <article className="card" id={`f-${product.id}`}>
      <div className="wall">
        <Frame product={sized} lang={lang} t={t} onOrder={onOrder} />
      </div>
      <div className="body">
        <h3 className="ayah-name">{product.name.ar}</h3>
        <div className="meta">{meta}</div>
        <SizeSwitch product={product} size={size} onSize={setSize} t={t} />
        {product.a3 && size === 'A3' && <p className="size-why">{t.a3Why}</p>}
        <div className="buy">
          <PriceTag t={t} size={size} />
          <div className="acts">
            <ShareButton product={product} t={t} lang={lang} />
            <OrderButton label={t.buy} onClick={() => onOrder({ product: sized })} />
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

const PHONE = '(max-width: 560px)';

/** True on a phone (one card per row): the collection then grows with "show more" instead of pages. */
function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const change = () => setPhone(mq.matches);
    mq.addEventListener('change', change);
    return () => mq.removeEventListener('change', change);
  }, []);
  return phone;
}

/** Page numbers: all of them up to 7 pages, then with "…" for the gaps: 1 … 4 5 6 … 12 */
function pageList(page, count) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const keep = new Set([1, count, page - 1, page, page + 1]);
  const list = [];
  for (let n = 1; n <= count; n++) {
    if (keep.has(n)) list.push(n);
    else if (list[list.length - 1] !== '…') list.push('…');
  }
  return list;
}

function Pager({ page, count, onPage, t }) {
  if (count < 2) return null;
  return (
    <nav className="pager" aria-label={t.pages}>
      <button type="button" className="arrow" onClick={() => onPage(page - 1)} disabled={page === 1} aria-label={t.pagePrev}>
        <span aria-hidden="true">‹</span>
      </button>
      {pageList(page, count).map((n, i) =>
        n === '…' ? (
          <span key={`gap${i}`} className="gap" aria-hidden="true">…</span>
        ) : (
          <button
            key={n}
            type="button"
            onClick={() => onPage(n)}
            aria-current={n === page ? 'page' : undefined}
            aria-label={`${t.page} ${n}`}
          >
            {n}
          </button>
        ),
      )}
      <button type="button" className="arrow" onClick={() => onPage(page + 1)} disabled={page === count} aria-label={t.pageNext}>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  );
}

/**
 * A collection of frames: the ayat, or the hadiths.
 * custom: show the "your own text" card at the end; search: show the search field (ayat only).
 */
export default function Collection({ id, items, title, text, custom, search, focus, t, lang, onOrder }) {
  const [query, setQuery] = useState('');
  const found = useMemo(() => searchProducts(items, query), [items, query]);
  const searching = query.trim() !== '';
  const phone = usePhone();
  const section = useRef(null);
  // computer and tablet: numbered pages of PAGE_SIZE cards; phone: PHONE_STEP more cards at each "show more"
  const [page, setPage] = useState(1);
  const [shown, setShown] = useState(PHONE_STEP);
  // the "your own ayah" card is the last card of the list
  const cells = useMemo(() => [...found, ...(custom ? ['custom'] : [])], [found, custom]);
  const pageCount = Math.max(1, Math.ceil(cells.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = phone ? cells.slice(0, shown) : cells.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // a new search starts again from the first cards
  useEffect(() => {
    setPage(1);
    setShown(PHONE_STEP);
  }, [query]);

  // after a shared frame was closed: show the page that holds its card, then scroll to it
  useEffect(() => {
    if (!focus) return;
    const index = cells.findIndex((c) => c !== 'custom' && c.id === focus.id);
    if (index < 0) return;
    setPage(Math.floor(index / PAGE_SIZE) + 1);
    setShown((s) => Math.max(s, Math.ceil((index + 1) / PHONE_STEP) * PHONE_STEP));
    setTimeout(() => document.getElementById(`f-${focus.id}`)?.scrollIntoView({ block: 'center' }), 50);
  }, [focus]); // eslint-disable-line react-hooks/exhaustive-deps

  const goTo = (n) => {
    setPage(Math.min(pageCount, Math.max(1, n)));
    // back to the top of the collection, the pager being under the cards
    section.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <section id={id} ref={section}>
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
          {visible.map((p) =>
            p === 'custom' ? (
              <CustomCard key="custom" t={t} onOrder={onOrder} />
            ) : (
              <ProductCard key={p.id} product={p} t={t} lang={lang} onOrder={onOrder} />
            ),
          )}
        </div>
        {phone ? (
          shown < cells.length && (
            <div className="more">
              <button type="button" className="wa ghost" onClick={() => setShown((s) => s + PHONE_STEP)}>
                <span>{t.showMore}</span>
                <small>({cells.length - shown})</small>
              </button>
            </div>
          )
        ) : (
          <Pager page={current} count={pageCount} onPage={goTo} t={t} />
        )}
      </div>
    </section>
  );
}

function CustomCard({ t, onOrder }) {
  return (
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
  );
}
