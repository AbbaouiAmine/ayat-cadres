import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_LANG } from './config.js';
import { LANGUAGES, TEXTS } from './i18n.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Collection from './components/Collection.jsx';
import Accessories from './components/Accessories.jsx';
import Steps from './components/Steps.jsx';
import OrderForm from './components/OrderForm.jsx';
import Lightbox from './components/Lightbox.jsx';
import { ADHKAR, HADITHS, PRODUCTS } from './products.js';

const STORAGE_KEY = 'lang';

function initialLang() {
  // ?lang=fr in the address wins, so a link can be shared in a given language
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl && TEXTS[fromUrl]) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TEXTS[saved]) return saved;
  } catch (e) {
    // storage unavailable (private mode): use the default
  }
  return DEFAULT_LANG;
}

/** The frame named in a shared link (?p=<id>), shown enlarged when the site opens. */
function sharedProduct() {
  const id = new URLSearchParams(window.location.search).get('p');
  return (id && [...PRODUCTS, ...HADITHS, ...ADHKAR].find((p) => p.id === id)) || null;
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = TEXTS[lang];
  const [order, setOrder] = useState(null); // { product } or { custom: true } while the form is open
  // accessories added to the order: { <id>: quantity }
  const [extras, setExtras] = useState({});
  const closeOrder = useCallback(() => setOrder(null), []);
  const [shared, setShared] = useState(sharedProduct);
  // the frame whose card the collections should bring into view: { id } (a new object each time)
  const [focus, setFocus] = useState(null);
  const closeShared = useCallback(() => {
    // leave the visitor on the card of the shared frame, and drop ?p= from the address
    setShared((p) => {
      if (p) setFocus({ id: p.id });
      return null;
    });
    const params = new URLSearchParams(window.location.search);
    params.delete('p');
    const query = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
  }, []);

  useEffect(() => {
    const { dir } = LANGUAGES.find((l) => l.code === lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.brand;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // ignore
    }
  }, [lang, t.brand]);

  return (
    <>
      <div className="notice">{t.slogan}</div>
      <Header t={t} lang={lang} onLang={setLang} />
      <main>
        <Hero t={t} lang={lang} onOrder={setOrder} />
        <Collection
          id="collection"
          items={PRODUCTS}
          title={t.collectionTitle}
          text={t.collectionText}
          custom
          search
          focus={focus}
          t={t}
          lang={lang}
          onOrder={setOrder}
        />
        <Collection
          id="hadith"
          items={HADITHS}
          title={t.hadithTitle}
          text={t.hadithText}
          focus={focus}
          t={t}
          lang={lang}
          onOrder={setOrder}
        />
        <Collection
          id="adhkar"
          items={ADHKAR}
          title={t.adhkarTitle}
          text={t.adhkarText}
          focus={focus}
          t={t}
          lang={lang}
          onOrder={setOrder}
        />
        <Accessories t={t} lang={lang} extras={extras} onExtras={setExtras} />
        <Steps t={t} />
      </main>
      <footer>
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {t.brand} · {t.rights}
          </span>
          <span>{t.footer}</span>
          <span className="version">
            {t.version} <bdi dir="ltr">{__APP_VERSION__}</bdi>
          </span>
        </div>
      </footer>
      {shared && <Lightbox product={shared} lang={lang} t={t} onClose={closeShared} onOrder={setOrder} />}
      {order && <OrderForm order={order} extras={extras} onExtras={setExtras} t={t} lang={lang} onClose={closeOrder} />}
    </>
  );
}
