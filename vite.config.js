import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pkg from './package.json' with { type: 'json' };
import { ADHKAR, HADITHS, PRODUCTS } from './src/products.js';
import { SITE_URL } from './src/config.js';
import { TEXTS } from './src/i18n.js';

// added to image addresses so browsers fetch the new prints after each publish
const BUILD_ID = Date.now().toString(36);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * One small page per frame, p/<id>/index.html: WhatsApp, Facebook, Telegram… read its tags to show
 * the frame's picture, name and description under a shared link; a visitor is sent straight on
 * to the site, which opens that frame enlarged (?p=<id>, keeping ?lang=).
 */
function sharePages() {
  const t = TEXTS.ar;
  return {
    name: 'share-pages',
    apply: 'build',
    generateBundle() {
      for (const p of [...PRODUCTS, ...HADITHS, ...ADHKAR]) {
        const page = `${SITE_URL}p/${p.id}/`;
        const image = `${SITE_URL}${p.image}?v=${BUILD_ID}`;
        const [w, h] = p.orientation === 'portrait' ? [990, 1400] : [1400, 990];
        const title = `${p.name.ar} · ${t.brand}`;
        const target = `../../?p=${encodeURIComponent(p.id)}`;
        const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(t.lead)}">
<link rel="canonical" href="${esc(page)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.brand)}">
<meta property="og:locale" content="ar_AR">
<meta property="og:url" content="${esc(page)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(t.lead)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="${w}">
<meta property="og:image:height" content="${h}">
<meta property="og:image:alt" content="${esc(p.name.ar)}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url=${esc(target)}">
<script>location.replace(${JSON.stringify(target)} + location.search.replace('?', '&'));</script>
</head>
<body><a href="${esc(target)}">${esc(p.name.ar)}</a></body>
</html>
`;
        this.emitFile({ type: 'asset', fileName: `p/${p.id}/index.html`, source: html });
      }
    },
  };
}

// base './' keeps asset paths relative, so the site works on GitHub Pages
// whatever the repository name (user.github.io/<repo>/) or with a custom domain.
export default defineConfig({
  plugins: [react(), sharePages()],
  base: './',
  // the version shown in the footer comes from package.json
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_ID__: JSON.stringify(BUILD_ID),
  },
});
