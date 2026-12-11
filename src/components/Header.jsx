import { LANGUAGES } from '../i18n.js';
import { BagIcon } from './OrderButton.jsx';

export default function Header({ t, lang, onLang }) {
  return (
    <header>
      <div className="wrap bar">
        <div className="brand">
          <i aria-hidden="true" />
          <span>{t.brand}</span>
        </div>
        <div className="lang" role="group" aria-label="Language">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              className={l.code === 'ar' ? 'arabic' : ''}
              aria-pressed={l.code === lang}
              onClick={() => onLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <a className="nav" href="#hadith">
          {t.hadithNav}
        </a>
        <a className="nav" href="#adhkar">
          {t.adhkarNav}
        </a>
        <a className="nav" href="#accessories">
          {t.accNav}
        </a>
        <a className="wa top" href="#collection" aria-label={t.buy}>
          <BagIcon />
          <span>{t.buy}</span>
        </a>
      </div>
    </header>
  );
}
