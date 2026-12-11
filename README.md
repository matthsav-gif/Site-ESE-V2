# Site ESE · Event & Safety Engineering

Site statique **Astro** pour `ese-techsolutions.com`. Porté depuis la maquette React validée, design et contenus conservés.

## Lancer le site en local

Dans un terminal, depuis ce dossier :

```bash
npm install      # une seule fois
npm run dev      # ouvre http://localhost:4321
```

Pour générer la version finale (dossier `dist/` à mettre en ligne) :

```bash
npm run build
npm run preview  # prévisualise le résultat final
```

## Structure

```
src/
  data/v3.js            ← contenus du site (FR et EN) : références, fiches, métiers, offre, FAQ, SEO
  data/site.js          ← coordonnées, adresse du formulaire, textes des pages légales (site.en.js : anglais)
  data/avis-google.json ← avis Google affichés sur l'accueil
  pages/                ← 67 pages : accueil, métiers, références, guides, journal, pages légales, /en
  components/v3/        ← gabarits des pages (accueil, métier, fiche référence, guide, contact…)
  layouts/BaseLayout    ← <head>, SEO, données structurées, fil d'Ariane
  styles/ese.css        ← charte graphique et polices
public/
  images/  fonts/  ese.js (menu, filtres, lightbox)
  v/                    ← visite 3D du FDL (page autonome, hors charte et hors CSP)
scripts/verifier-site.mjs    ← contrôle du site construit (liens, titres, h1, scripts autorisés par la CSP)
scripts/servir-dist-csp.mjs  ← sert dist/ en local avec la CSP, pour la tester (port 4345)
vercel.json             ← en-têtes de sécurité (dont CSP), cache, redirections, commande de build
```

## Mise en ligne

Un push sur `main` met en production sur Vercel (projet `site-ese-yirw`). Chaque branche a sa preview. Avant de pousser :

```bash
npm run check    # construit le site puis contrôle liens, titres, descriptions et h1
```

Vercel lance lui-même `npm run check` à chaque déploiement : un défaut bloque la mise en ligne. Les points « à reprendre » (titre trop long, par exemple) sont affichés sans bloquer.

## Si un script en ligne change

La CSP de `vercel.json` autorise chaque script écrit dans une page par son empreinte. Si le contrôle dit « script en ligne absent de la CSP », copier l'empreinte indiquée dans `script-src` de `vercel.json`, puis relancer `npm run check`.

## Automatismes

Quatre tâches planifiées font vivre le site (post Google du lundi, avis Google du mardi, guide du 10, relevé de visibilité du 1er) et une cinquième publie le Journal de terrain le 1er et le 15. Leurs journaux sont dans la Dropbox, `11. SITE WEB V2 2026/12_JOURNAUX_TACHES` (raccourci `~/Documents/Claude/ese-journaux/`). État complet du projet : `11. SITE WEB V2 2026/ETAT_2026-12-11.md`.

## Documents

- `ROADMAP.md` : ce qui est fait, ce qui est prévu, ce qui attend une décision.
- `AUDIT-5.2.md` : audit de novembre 2026 et suites.
