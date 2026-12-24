import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ACCESSORIES, chosen, extrasTotal } from '../accessories.js';
import { A3_PRICE, DELIVERY_VALUE, MAX_QUANTITY, framesPrice, whatsappLink } from '../config.js';
import { bestSize, formatText } from '../sizes.js';

const SAVED = 'order-contact';

/**
 * Any phone number, local or international (8 to 15 digits, optional + or 00).
 * A Moroccan local number (06/07/05 + 8 digits) gets +212, so the shop can call it back directly.
 * Returns the number to show in the order, or null when it does not look like a phone number.
 */
export function normalizePhone(value) {
  const s = value.replace(/[\s.\-()]/g, '');
  if (/^0[5-7]\d{8}$/.test(s)) return `+212${s.slice(1)}`;
  const intl = s.startsWith('00') ? `+${s.slice(2)}` : s;
  return /^\+?\d{8,15}$/.test(intl) ? intl : null;
}

const pretty = (p) =>
  /^\+212\d{9}$/.test(p) ? `+212 ${p.slice(4, 7)} ${p.slice(7, 9)} ${p.slice(9, 11)} ${p.slice(11)}` : p;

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
 * extras: the accessories added, { <id>: quantity }.
 * order: { product } for a frame of the collection, or { custom: true } for another ayah.
 */
export default function OrderForm({ order, extras, onExtras, t, lang, onClose }) {
  const [values, setValues] = useState(() => ({ fullName: '', phone: '', address: '', ayah: '', ...loadContact() }));
  const [errors, setErrors] = useState({});
  const [sentLink, setSentLink] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { product, custom } = order;
  // A3 is offered for the frames that have an A3 composition, and chosen first for them
  const [size, setSize] = useState(() => (product && product.a3 ? product.size || bestSize(product) : 'A4'));
  const framesTotal = `${framesPrice(quantity, size)} ${t.currency}`;
  const total = `${framesPrice(quantity, size) + extrasTotal(extras)} ${t.currency}`;
  const setExtra = (id, n) => onExtras((e) => ({ ...e, [id]: Math.min(MAX_QUANTITY, Math.max(0, n)) }));
  const firstRef = useRef(null);
  // accessories already added from the accessories section: the list starts open to show them
  const [accOpen] = useState(() => chosen(extras).length > 0);
  const format = product && formatText(t, product, size);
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
    const required = ['fullName', 'phone', 'address', ...(custom ? ['ayah'] : [])];
    const er = {};
    required.forEach((k) => {
      if (!values[k].trim()) er[k] = t.fRequired;
    });
    const phone = normalizePhone(values.phone);
    if (values.phone.trim() && !phone) er.phone = t.fPhoneError;
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`f-${Object.keys(er)[0]}`)?.focus();
      return;
    }
    const { fullName, address } = values;
    try {
      localStorage.setItem(SAVED, JSON.stringify({ fullName, phone: values.phone, address }));
    } catch (err) {
      // storage unavailable: nothing to remember
    }
    const lines = [
      t.msgNewOrder,
      `• ${t.fItem}: ${item}`,
      ...(custom ? [`• ${t.fAyah}: ${values.ayah.trim()}`] : []),
      `• ${t.fQuantity}: ${quantity}`,
      ...chosen(extras).map(({ accessory: a, n }) => `• ${t.accOne}: ${a.name[lang]} × ${n} (${a.price * n} ${t.currency})`),
      `• ${t.fTotal}: ${total} (${t.freeDelivery} · ${t.cod})`,
      `• ${t.fFullName}: ${fullName.trim()}`,
      `• ${t.fPhone}: ${pretty(phone)}`,
      `• ${t.fAddress}: ${address.trim()}`,
    ];
    const link = whatsappLink(lines.join('\n'));
    window.open(link, '_blank', 'noopener');
    setSentLink(link);
    onExtras({});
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
            {product && product.a3 && (
              <div className="f">
                <span className="lbl" id="s-label">
                  {t.sizeLabel}
                </span>
                <div className="qty sizes-form" role="radiogroup" aria-labelledby="s-label">
                  {['A3', 'A4'].map((s) => (
                    <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => setSize(s)}>
                      <b>{s}</b>
                      <small>
                        {s === 'A3' ? A3_PRICE : framesPrice(1, 'A4')} {t.currency}
                        {s === bestSize(product) ? ` · ${t.recommended}` : ''}
                      </small>
                    </button>
                  ))}
                </div>
                <span className="hint">{size === 'A3' ? t.a3Why : t.a4Note}</span>
              </div>
            )}
            {custom && field('ayah', t.fAyah, { rows: 2, placeholder: t.fAyahHint, ref: firstRef })}
            <div className="f">
              <span className="lbl" id="q-label">
                {t.fQuantity}
              </span>
              <div className="qty" role="radiogroup" aria-labelledby="q-label">
                {Array.from({ length: MAX_QUANTITY }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={quantity === n}
                    onClick={() => setQuantity(n)}
                  >
                    <b>{n}</b>
                    <small>
                      {framesPrice(n, size)} {t.currency}
                    </small>
                  </button>
                ))}
              </div>
              {quantity > 1 && <span className="hint">{t.fQuantityHint}</span>}
            </div>
            {field('fullName', t.fFullName, { autoComplete: 'name', ref: custom ? undefined : firstRef })}
            {field('phone', t.fPhone, { type: 'tel', inputMode: 'tel', autoComplete: 'tel', dir: 'ltr', placeholder: '06 12 34 56 78' })}
            {field('address', t.fAddress, { rows: 3, autoComplete: 'street-address', placeholder: t.fAddressHint })}
            {/* closed at first, so the form looks simple: the visitor opens it to add accessories */}
            <details className="f acc-more" open={accOpen}>
              <summary className="lbl">
                {t.accForm}
                {chosen(extras).length > 0 && (
                  <small>
                    {' '}
                    · {extrasTotal(extras)} {t.currency}
                  </small>
                )}
              </summary>
              <div className="extras">
                {ACCESSORIES.map((a) => {
                  const n = extras[a.id] || 0;
                  return (
                    <div key={a.id} className={n ? 'on' : undefined}>
                      <span>
                        {a.name[lang]} <small>{a.price} {t.currency}</small>
                      </span>
                      <span className="step-n" role="group" aria-label={a.name[lang]}>
                        <button type="button" onClick={() => setExtra(a.id, n - 1)} disabled={!n} aria-label={t.accLess}>
                          −
                        </button>
                        <b aria-live="polite">{n}</b>
                        <button type="button" onClick={() => setExtra(a.id, n + 1)} disabled={n === MAX_QUANTITY} aria-label={t.accMore}>
                          +
                        </button>
                      </span>
                    </div>
                  );
                })}
              </div>
            </details>
            {/* the usual delivery price is shown crossed out: the customer sees it is offered */}
            <dl className="bill">
              <div>
                <dt>
                  {t.fFrames} {size} × {quantity}
                </dt>
                <dd>{framesTotal}</dd>
              </div>
              {chosen(extras).map(({ accessory: a, n }) => (
                <div key={a.id}>
                  <dt>
                    {a.name[lang]} × {n}
                  </dt>
                  <dd>
                    {a.price * n} {t.currency}
                  </dd>
                </div>
              ))}
              <div>
                <dt>{t.fDelivery}</dt>
                <dd>
                  <s>
                    {DELIVERY_VALUE} {t.currency}
                  </s>{' '}
                  <span className="free">{t.fFree}</span>
                </dd>
              </div>
              <div className="sum">
                <dt>{t.fToPay}</dt>
                <dd>{total}</dd>
              </div>
            </dl>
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
