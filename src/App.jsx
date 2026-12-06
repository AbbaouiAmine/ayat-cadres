import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_LANG } from './config.js';
import { LANGUAGES, TEXTS } from './i18n.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Collection from './components/Collection.jsx';
import Steps from './components/Steps.jsx';
import OrderForm from './components/OrderForm.jsx';
import { HADITHS, PRODUCTS } from './products.js';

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

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = TEXTS[lang];
  const [order, setOrder] = useState(null); // { product } or { custom: true } while the form is open
  const closeOrder = useCallback(() => setOrder(null), []);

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
          t={t}
          lang={lang}
          onOrder={setOrder}
        />
        <Collection
          id="hadith"
          items={HADITHS}
          title={t.hadithTitle}
          text={t.hadithText}
          t={t}
          lang={lang}
          onOrder={setOrder}
        />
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
      {order && <OrderForm order={order} t={t} lang={lang} onClose={closeOrder} />}
    </>
  );
}
