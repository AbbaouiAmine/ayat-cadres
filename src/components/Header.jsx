import { LANGUAGES } from '../i18n.js';
import WhatsAppButton from './WhatsAppButton.jsx';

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
        <WhatsAppButton message={t.msgQuestion} label={t.whatsapp} className="top" />
      </div>
    </header>
  );
}
