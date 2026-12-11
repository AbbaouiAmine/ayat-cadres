import { ACCESSORIES, chosen } from '../accessories.js';

/** A small black frame with grey lines in place of the calligraphy. */
function MiniFrame({ x, y, w, h }) {
  const line = (k, part) => (
    <rect x={x + w / 2 - (w * part) / 2} y={y + h * k - 2.5} width={w * part} height="5" rx="2.5" fill="#333" />
  );
  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill="#141414" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="#fff" />
      <rect x={x + w / 2 - w * 0.14} y={y + h * 0.2} width={w * 0.28} height="3" rx="1.5" fill="#bbb" />
      {line(0.44, 0.62)}
      {line(0.6, 0.48)}
      <rect x={x + w / 2 - w * 0.11} y={y + h * 0.79} width={w * 0.22} height="3" rx="1.5" fill="#bbb" />
    </>
  );
}

// Drawings shown until there are photos of the products.
const ART = {
  stand: (
    <>
      <path d="M150 62 L212 226" stroke="#7a5836" strokeWidth="8" strokeLinecap="round" />
      <rect x="20" y="228" width="260" height="10" rx="2" fill="#c9a27a" />
      <rect x="34" y="238" width="10" height="42" fill="#b48d65" />
      <rect x="256" y="238" width="10" height="42" fill="#b48d65" />
      <path d="M142 46 L92 226 M158 46 L208 226" stroke="#9c7248" strokeWidth="8" strokeLinecap="round" />
      <MiniFrame x={62} y={70} w={176} h={126} />
      <rect x="78" y="196" width="144" height="9" rx="2" fill="#9c7248" />
      <rect x="92" y="188" width="12" height="10" rx="2" fill="#7a5836" />
      <rect x="196" y="188" width="12" height="10" rx="2" fill="#7a5836" />
    </>
  ),
  strips: (
    <>
      <MiniFrame x={62} y={34} w={176} h={126} />
      <path d="M150 170 v20 m-7 -7 l7 7 l7 -7" stroke="#9a9a9a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${56 + i * 50} 202)`}>
          <rect x="0" y="0" width="17" height="58" rx="4" fill="#fff" stroke="#8a8a8a" strokeWidth="1.5" />
          <rect x="21" y="0" width="17" height="58" rx="4" fill="#fff" stroke="#8a8a8a" strokeWidth="1.5" />
          <path d="M0 46 h17 M21 46 h17" stroke="#8a8a8a" strokeWidth="1.5" />
          <path d="M4 10 h9 M4 18 h9 M4 26 h9 M4 34 h9 M25 10 h9 M25 18 h9 M25 26 h9 M25 34 h9" stroke="#c4c4c4" strokeWidth="2" />
        </g>
      ))}
    </>
  ),
  gift: (
    <>
      <rect x="48" y="122" width="204" height="130" fill="#c79b6b" />
      <rect x="38" y="94" width="224" height="36" rx="2" fill="#d6ad80" />
      <rect x="38" y="127" width="224" height="3" fill="#a97f52" />
      <rect x="137" y="94" width="26" height="158" fill="#141414" />
      <path d="M150 92 C118 40 70 56 90 80 C102 94 132 94 150 92 Z M150 92 C182 40 230 56 210 80 C198 94 168 94 150 92 Z" fill="none" stroke="#141414" strokeWidth="9" strokeLinejoin="round" />
      <rect x="140" y="82" width="20" height="18" rx="4" fill="#141414" />
      <g transform="rotate(-7 214 200)">
        <rect x="180" y="176" width="66" height="46" rx="3" fill="#fff" stroke="#d8d8d8" />
        <rect x="190" y="188" width="46" height="4" rx="2" fill="#999" />
        <rect x="190" y="198" width="36" height="4" rx="2" fill="#c4c4c4" />
        <rect x="190" y="208" width="24" height="4" rx="2" fill="#c4c4c4" />
      </g>
    </>
  ),
};

/** The accessories, in their own section: each is added to the order of a frame. */
export default function Accessories({ t, lang, extras, onExtras }) {
  const any = chosen(extras).length > 0;
  return (
    <section id="accessories">
      <div className="wrap">
        <h2>{t.accTitle}</h2>
        <p className="sub">{t.accText}</p>
        <div className="grid">
          {ACCESSORIES.map((a) => {
            const on = extras[a.id] > 0;
            return (
              <article className="card acc" key={a.id}>
                <div className="wall">
                  <svg viewBox="0 0 300 290" aria-hidden="true">{ART[a.art]}</svg>
                </div>
                <div className="body">
                  <h3>{a.name[lang]}</h3>
                  <div className="meta">{a.text[lang]}</div>
                  <div className="buy">
                    <span className="tag" dir="ltr">
                      <b>{a.price}</b>
                      <small>{t.currency}</small>
                    </span>
                    <button
                      type="button"
                      className={`wa${on ? '' : ' ghost'}`}
                      aria-pressed={on}
                      onClick={() => onExtras((e) => ({ ...e, [a.id]: on ? 0 : 1 }))}
                    >
                      <span aria-hidden="true">{on ? '✓' : '+'}</span>
                      <span>{on ? t.accAdded : t.accAdd}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="acc-next" aria-live="polite">
          {any && (
            <>
              <span>{t.accNext}</span>
              <a className="wa" href="#collection">
                <span>{t.accChoose}</span>
              </a>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
