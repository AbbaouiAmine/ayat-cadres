import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { whatsappLink } from '../config.js';

const SAVED = 'order-contact';

/** Moroccan numbers only: 06/07/05 + 8 digits, with or without +212 / 00212. Returns +212XXXXXXXXX or null. */
export function moroccanPhone(value) {
  const m = value.replace(/[\s.\-()]/g, '').match(/^(?:\+212|00212|212|0)([5-7]\d{8})$/);
  return m ? `+212${m[1]}` : null;
}

const pretty = (p) => `+212 ${p.slice(4, 7)} ${p.slice(7, 9)} ${p.slice(9, 11)} ${p.slice(11)}`;

function loadContact() {
  try {
    return JSON.parse(localStorage.getItem(SAVED)) || {};
  } catch (e) {
    return {};
  }
}

/**
 * Order form in a dialog. On submit, WhatsApp opens on the shop's number
 * with the whole order written, ready to send.
 * order: { product } for a frame of the collection, or { custom: true } for another ayah.
 */
export default function OrderForm({ order, t, lang, onClose }) {
  const [values, setValues] = useState(() => ({ firstName: '', lastName: '', phone: '', city: '', address: '', ayah: '', ...loadContact() }));
  const [errors, setErrors] = useState({});
  const [sentLink, setSentLink] = useState(null);
  const firstRef = useRef(null);
  const { product, custom } = order;
  const format = product && t[product.orientation];
  // the Arabic name always, plus the visitor's language when it differs
  const localName = product && lang !== 'ar' ? `${product.name[lang]} · ` : '';
  const item = product ? `${product.name.ar} · ${localName}${format}` : t.customName;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const required = ['firstName', 'lastName', 'phone', 'city', 'address', ...(custom ? ['ayah'] : [])];
    const er = {};
    required.forEach((k) => {
      if (!values[k].trim()) er[k] = t.fRequired;
    });
    const phone = moroccanPhone(values.phone);
    if (values.phone.trim() && !phone) er.phone = t.fPhoneError;
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`f-${Object.keys(er)[0]}`)?.focus();
      return;
    }
    const { firstName, lastName, city, address } = values;
    try {
      localStorage.setItem(SAVED, JSON.stringify({ firstName, lastName, phone: values.phone, city, address }));
    } catch (err) {
      // storage unavailable: nothing to remember
    }
    const lines = [
      t.msgNewOrder,
      `• ${t.fItem}: ${item}`,
      ...(custom ? [`• ${t.fAyah}: ${values.ayah.trim()}`] : []),
      `• ${t.fFirstName}: ${firstName.trim()}`,
      `• ${t.fLastName}: ${lastName.trim()}`,
      `• ${t.fPhone}: ${pretty(phone)}`,
      `• ${t.fCity}: ${city.trim()}`,
      `• ${t.fAddress}: ${address.trim()}`,
    ];
    const link = whatsappLink(lines.join('\n'));
    window.open(link, '_blank', 'noopener');
    setSentLink(link);
  };

  const field = (k, label, props = {}) => (
    <div className={`f${errors[k] ? ' bad' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {props.rows ? (
        <textarea id={`f-${k}`} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />
      ) : (
        <input id={`f-${k}`} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />
      )}
      {errors[k] && <span className="err" id={`e-${k}`}>{errors[k]}</span>}
    </div>
  );

  return createPortal(
    // a click outside does not close the form, so what was typed is not lost
    <div className="ov">
      <div className="sheet-form" role="dialog" aria-modal="true" aria-labelledby="order-title">
        <button type="button" className="lb-close" aria-label={t.close} onClick={onClose}>
          ×
        </button>
        <h2 id="order-title">{t.orderTitle}</h2>
        <p className="item">
          {product && <span className="ayah">{product.name.ar}</span>}
          <span>{product ? `${localName}${format}` : t.customName}</span>
        </p>
        {sentLink ? (
          <div className="done" role="status">
            <p>{t.fDone}</p>
            <a className="wa" href={sentLink} target="_blank" rel="noopener noreferrer">
              {t.fDoneAgain}
            </a>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            {custom && field('ayah', t.fAyah, { rows: 2, placeholder: t.fAyahHint, ref: firstRef })}
            <div className="row">
              {field('firstName', t.fFirstName, { autoComplete: 'given-name', ref: custom ? undefined : firstRef })}
              {field('lastName', t.fLastName, { autoComplete: 'family-name' })}
            </div>
            {field('phone', t.fPhone, { type: 'tel', inputMode: 'tel', autoComplete: 'tel', dir: 'ltr', placeholder: '06 12 34 56 78' })}
            {field('city', t.fCity, { autoComplete: 'address-level2' })}
            {field('address', t.fAddress, { rows: 2, autoComplete: 'street-address' })}
            <p className="note">{t.fMorocco}</p>
            <button type="submit" className="wa submit">
              {t.fSubmit}
            </button>
            <p className="note small">{t.fHowSent}</p>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
