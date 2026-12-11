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
3. `src/config.js` : les prix (`PRICES` pour 1, 2 et 3 cadres, `EXTRA_FRAME` au-delà), livraison incluse.

## Ajouter un cadre

1. Mettre l'image dans `public/ayat/` (JPEG sur fond blanc, environ 1400 px de large).
2. Mettre la version haute définition (environ 2800 px de large) dans `public/ayat/large/`, sous le même nom ; c'est elle que montre la loupe.
3. Ajouter une entrée dans `src/products.js` : `id`, `image`, `orientation` (`landscape` ou `portrait`), le nom dans les trois langues, `text` (le texte arabe de l'ayah) et, si besoin, `keywords` (autres orthographes, par exemple « yassine yasin »). La recherche utilise le nom, le texte et les mots-clés.

## Accessoires

Les accessoires (section à part, vendus en option avec un cadre) sont dans `src/accessories.js` : prix, nom et description dans les trois langues. Les dessins sont dans `src/components/Accessories.jsx`.

## Publier sur GitHub Pages

Une fois le dépôt GitHub lié (`git remote add origin ...`) :

```bash
npm run deploy
```

Cette commande compile le site et pousse le dossier `dist` sur la branche `gh-pages`. Dans GitHub, il faut ensuite choisir la branche `gh-pages` dans Settings > Pages. Les chemins sont relatifs (`base: './'` dans `vite.config.js`), donc le site marche quel que soit le nom du dépôt, et aussi avec un domaine personnalisé.
