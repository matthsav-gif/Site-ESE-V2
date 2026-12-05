# Feuille de route du site ESE

Mise à jour : 4 décembre 2026. Site : https://ese-techsolutions.com

## État

- 67 pages en ligne (FR et EN), plus la visite 3D du FDL sur une adresse non indexée.
- Audit de novembre soldé : les 14 constats sont traités (`AUDIT-5.2.md`).
- Google, relevé du 1er décembre : page 1 sur les quatre requêtes suivies (2e sur « direction technique événementielle Paris », 3e sur « régie générale événementielle Paris », 2e sur « notice de sécurité ERP événement Paris », 4e sur « stage manager événementiel Paris »).
- Automatismes en service : post Google hebdo, avis Google hebdo, guide mensuel, relevé mensuel, Journal de terrain le 1er et le 15.

## Fait

| Date | Sujet |
|---|---|
| 13/10 | Refonte « Du plan au terrain » |
| 19/11 | Astro 7, polices hébergées sur le site, contrôle automatique à chaque déploiement, images allégées |
| 26/11 | Titres et descriptions raccourcis, 12 photos noir et blanc refaites en style reportage, en-tête de sécurité CSP |
| 04/12 | Fil d'Ariane structuré pour Google sur toutes les pages internes, alertes de longueur dans le contrôle (branche `session-2026-12-04`, à fusionner) |

## À faire sans décision

| Priorité | Sujet | Effort |
|---|---|---|
| 1 | Vérifier le guide mensuel du 10/12 : première exécution de la tâche v2, qui écrit dans le dossier du site | 10 min |
| 2 | Vérifier dans la Search Console que les fils d'Ariane sont lus (2 à 3 semaines après la mise en ligne) | 10 min |
| 3 | Flux RSS du Journal de terrain, pour les lecteurs de flux et les IA | 1 h |

## En attente d'une décision

| Sujet | Question | Ma recommandation |
|---|---|---|
| Relevé IA | Perplexity exige maintenant un compte : le relevé mensuel ne mesure plus les IA | Créer un compte Perplexity neutre dédié au relevé, ou basculer sur une IA consultable sans compte |
| Visite 3D du FDL | Elle est hébergée sur le site ESE, sans CSP, avec des bibliothèques chargées depuis des sites externes | Si elle reste plus de quelques semaines, héberger les bibliothèques sur le site et lui appliquer la CSP, ou la déplacer sur le site du FDL |
| Tirets longs | Les étiquettes du design (« 02 — Nos métiers », « ESE — Du plan au terrain ») gardent le tiret long de la maquette | Les remplacer par un point médian ou une barre si la règle « pas de tiret long » vaut aussi pour ces étiquettes |
| Études de cas | 6 références sur 19 ont une fiche détaillée | Choisir les 2 ou 3 prochaines et fournir les faits (dates, jauges, périmètre ESE) |
| Journal en anglais | Le Journal de terrain n'existe qu'en français | À traduire seulement si une clientèle anglophone est visée |

## Règles à ne pas perdre

- Aucun fait inventé : références, chiffres et règles viennent du site ou de Légifrance.
- ESE « rédige » les notices de sécurité. Beat Per Light est un partenaire régulier. Pas de mention de la venue du Pape dans les posts.
- Pas de livrables clients sur le site. Pas de marque IA dans les fichiers image.
- Titres de 65 caractères au plus, descriptions de 170 au plus.

## Ménage du 5 décembre 2026

- 66 images jamais appelées retirées de `public/images` (18,7 Mo). Copie dans `ese-site-audit/images-retirees-2026-12-05.zip`, et dans l'historique git.
- Les quatre logos à la racine de `public` sont gardés : aucune page ne les appelle, mais une signature de mail ou une fiche externe peut pointer dessus.
- Branches déjà fusionnées supprimées sur GitHub. L'ancien site V2 reste accessible par l'étiquette `sauvegarde-site-v2-2026-10-13`.
