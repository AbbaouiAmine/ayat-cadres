import { useEffect, useRef, useState } from 'react';
import { shareLink } from '../config.js';

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
    </svg>
  );
}

/**
 * Shares a frame. On a phone it opens the phone's own share sheet (WhatsApp, Instagram, Facebook,
 * Messenger…); elsewhere a small menu with WhatsApp, Facebook, Telegram and "copy link".
 */
export default function ShareButton({ product, t, lang, className = '' }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const box = useRef(null);
  const url = shareLink(product, lang);
  const name = product.name[lang];
  const message = `${t.shareText} ${name}\n${url}`;

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => !box.current?.contains(e.target) && setOpen(false);
    const esc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation(); // close the menu only, not the zoom view under it
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc, true);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc, true);
    };
  }, [open]);

  const share = async (e) => {
    e.stopPropagation();
    const touch = window.matchMedia?.('(pointer: coarse)').matches;
    if (touch && navigator.share) {
      try {
        await navigator.share({ title: `${name} · ${t.brand}`, text: `${t.shareText} ${name}`, url });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return; // closed by the user
      }
    }
    setOpen((o) => !o);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (err) {
      window.prompt(t.shareCopy, url); // old browsers: let the user copy it by hand
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const enc = encodeURIComponent;
  const links = [
    ['WhatsApp', `https://wa.me/?text=${enc(message)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`],
    ['Telegram', `https://t.me/share/url?url=${enc(url)}&text=${enc(`${t.shareText} ${name}`)}`],
  ];

  return (
    <div className={`share ${className}`.trim()} ref={box} onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className="share-btn"
        onClick={share}
        aria-label={`${t.share} : ${name}`}
        aria-expanded={open}
        title={t.share}
      >
        <ShareIcon />
      </button>
      {open && (
        <div className="share-menu" role="menu">
          {links.map(([label, href]) => (
            <a key={label} role="menuitem" href={href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <button type="button" role="menuitem" onClick={copy}>
            {copied ? `✓ ${t.shareCopied}` : t.shareCopy}
          </button>
        </div>
      )}
    </div>
  );
}
