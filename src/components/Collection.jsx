import { PRODUCTS } from '../products.js';
import Frame from './Frame.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

function ProductCard({ product, t, lang }) {
  const format = t[product.orientation];
  const meta = lang === 'ar' ? format : `${product.name[lang]} · ${format}`;
  const price = product.price ? product.price[lang] : t.priceToSet;
  return (
    <article className="card">
      <div className="wall">
        <Frame product={product} lang={lang} t={t} />
      </div>
      <div className="body">
        <h3 className="ayah-name">{product.name.ar}</h3>
        <div className="meta">{meta}</div>
        <div className="meta">{price}</div>
        <WhatsAppButton
          message={`${t.msgOrder}${product.name[lang]} (${format})`}
          label={t.buy}
        />
      </div>
    </article>
  );
}

export default function Collection({ t, lang }) {
  return (
    <section id="collection">
      <div className="wrap">
        <h2>{t.collectionTitle}</h2>
        <p className="sub">{t.collectionText}</p>
        <div className="grid">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} t={t} lang={lang} />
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
              <WhatsAppButton message={t.msgCustom} label={t.customButton} ghost />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
