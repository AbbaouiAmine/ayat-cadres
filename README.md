# Ayat · Hadiths · Cadres

Site vitrine pour vendre des cadres A4 d'ayats calligraphiées. Pas de panier : le bouton « Commander » ouvre un formulaire (nom complet, téléphone (un numéro marocain local reçoit +212 automatiquement), adresse complète avec la ville). À la validation, WhatsApp s'ouvre sur le numéro de la boutique avec la commande déjà rédigée, dans la langue du visiteur ; le client n'a plus qu'à appuyer sur Envoyer.

- React 18 + Vite
- Trois langues : arabe (par défaut, de droite à gauche), français, anglais
- Publication sur GitHub Pages

## Lancer en local

```bash
npm install
npm run dev
```

## Avant la mise en ligne

1. `src/config.js` : mettre le vrai numéro WhatsApp (`WHATSAPP_NUMBER`, chiffres seulement, avec l'indicatif du pays).
2. `src/i18n.js` : le nom du site (`brand`) et les textes, dans les trois langues.
3. `src/products.js` : les prix (`price`), ou laisser `null` pour afficher « Prix : à définir ».

## Ajouter un cadre

1. Mettre l'image dans `public/ayat/` (JPEG sur fond blanc, environ 1400 px de large).
2. Ajouter une entrée dans `src/products.js` : `id`, `image`, `orientation` (`landscape` ou `portrait`) et le nom dans les trois langues.

## Publier sur GitHub Pages

Une fois le dépôt GitHub lié (`git remote add origin ...`) :

```bash
npm run deploy
```

Cette commande compile le site et pousse le dossier `dist` sur la branche `gh-pages`. Dans GitHub, il faut ensuite choisir la branche `gh-pages` dans Settings > Pages. Les chemins sont relatifs (`base: './'` dans `vite.config.js`), donc le site marche quel que soit le nom du dépôt, et aussi avec un domaine personnalisé.
