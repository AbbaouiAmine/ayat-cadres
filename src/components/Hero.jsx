import { FEATURED_ID, PRODUCTS } from '../products.js';
import Frame from './Frame.jsx';
import OrderButton from './OrderButton.jsx';
import { withPrices } from '../price.js';

export default function Hero({ t, lang, onOrder }) {
  const featured = PRODUCTS.find((p) => p.id === FEATURED_ID) || PRODUCTS[0];
  return (
    <div className="wrap hero">
      <div>
        <p className="kicker">سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ</p>
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        <p className="hero-price">
          <b>{withPrices(t.priceFrom)}</b>
          <span>{withPrices(t.offers)}</span>
        </p>
        <div className="cta">
          <OrderButton label={t.order} onClick={() => onOrder({ product: featured })} />
          <a className="wa ghost" href="#collection">
            <span>{t.seeCollection}</span>
          </a>
        </div>
      </div>
      <div className="wall">
        <Frame product={featured} lang={lang} t={t} onOrder={onOrder} />
      </div>
    </div>
  );
}
