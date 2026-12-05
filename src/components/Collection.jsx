import { PRODUCTS } from '../products.js';
import Frame from './Frame.jsx';
import OrderButton from './OrderButton.jsx';

function ProductCard({ product, t, lang, onOrder }) {
  const format = t[product.orientation];
  const meta = lang === 'ar' ? format : `${product.name[lang]} · ${format}`;
  const price = product.price ? product.price[lang] : t.priceToSet;
  return (
    <article className="card">
      <div className="wall">
        <Frame product={product} lang={lang} t={t} onOrder={onOrder} />
      </div>
      <div className="body">
        <h3 className="ayah-name">{product.name.ar}</h3>
        <div className="meta">{meta}</div>
        <div className="meta">{price}</div>
        <OrderButton label={t.buy} onClick={() => onOrder({ product })} />
      </div>
    </article>
  );
}

export default function Collection({ t, lang, onOrder }) {
  return (
    <section id="collection">
      <div className="wrap">
        <h2>{t.collectionTitle}</h2>
        <p className="sub">{t.collectionText}</p>
        <div className="grid">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} t={t} lang={lang} onOrder={onOrder} />
          ))}
          <article className="card custom">
            <div className="wall">
              <p>
                <span className="orn" aria-hidden="true">﴿ ... ﴾</span>
                {t.customTitle}
              </p>
            </div>
            <div className="body">
              <h3>{t.customName}</h3>
              <div className="meta">{t.priceToSet}</div>
              <OrderButton label={t.customButton} onClick={() => onOrder({ custom: true })} ghost />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
