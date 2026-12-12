# Feuille de route du site ESE

Mise à jour : 11 décembre 2026. Site : https://ese-techsolutions.com

## État

- 78 pages en ligne (FR et EN), 11 guides, 9 articles du Journal, flux RSS. État détaillé : `../ETAT_2026-12-11.md` dans la Dropbox. (FR et EN), plus la visite 3D du FDL sur une adresse non indexée.
- Audit de novembre soldé : les 14 constats sont traités (`AUDIT-5.2.md`).
- Google, relevé du 11 décembre : page 1 sur les quatre requêtes suivies (2e direction technique, 3e régie générale, 2e notice de sécurité, 3e stage manager, contre 4e le 1er). Le guide synoptique est 1er sur sa requête un jour après sa mise en ligne. Détail dans `ese-journaux/visibilite-ia.md`.
- Search Console (28 jours au 09/12) : 67 clics, 4 700 impressions, position moyenne 10,7 ; 58 pages indexées ; fils d'Ariane lus (8 valides, 0 erreur).
- Automatismes en service : post Google hebdo, avis Google hebdo, guide mensuel, relevé mensuel, Journal de terrain le 1er et le 15.

## Fait

| Date | Sujet |
|---|---|
| 13/10 | Refonte « Du plan au terrain » |
| 19/11 | Astro 7, polices hébergées sur le site, contrôle automatique à chaque déploiement, images allégées |
| 26/11 | Titres et descriptions raccourcis, 12 photos noir et blanc refaites en style reportage, en-tête de sécurité CSP |
| 04/12 | Fil d'Ariane structuré pour Google sur toutes les pages internes, alertes de longueur dans le contrôle |
| 10/12 | Guide « Le synoptique technique d'un événement » (FR + EN), par la tâche mensuelle v2 |
| 11/12 | Liens internes avec barre finale (39 doublons d'adresse), maillage vers les guides et le Journal, données structurées des pages contact, à propos, index et articles, guide régisseur général renforcé (PR 8, en ligne le 11/12, redirections 308 contrôlées en production) |
| 11/12 | Guide « Le plan d'implantation d'un événement » (FR + EN), guide stage manager renforcé (conduite, show, différence avec le régisseur plateau), colonne Guides dans le pied de page : chaque guide FR et EN relié depuis toutes les pages (PR 9, en ligne le 11/12, contrôlée en production, IndexNow 200) |
| 11/12 | Flux RSS du Journal de terrain (`/journal/rss.xml`), déclaré dans l'en-tête des pages FR et dans `llms.txt`, alimenté automatiquement par le tableau du Journal (PR 10, en ligne le 11/12) |
| 11/12 | Guide « Le renfort technique à la journée » (FR + EN), relié depuis les guides régie et stage manager et le pied de page (PR 11, en ligne le 11/12) |
| 11/12 | SOCLE sans ® ni « marque déposée » sur tout le site et dans le PDF des CGV (PR 12) |
| 11/12 | Passe SEO et IA : llms-full avec guides et Journal, schémas des fiches et de SOCLE, titres repris, IndexNow sur tout le sitemap, indexation demandée pour les nouveaux guides (PR 13) |
| 12/12 | Guide « Le budget technique d'un événement » (FR + EN) |
| 12/12 | Guide « Convention et plénière : la technique » (FR + EN) |

## À faire sans décision

| Priorité | Sujet | Effort |
|---|---|---|
| 1 | Search Console, mi-janvier : le motif « autre page avec canonique » doit baisser, demander la validation | 10 min |
| 2 | Pages anglaises « détectées, non indexées » (20) : les guides EN sont désormais reliés depuis toutes les pages anglaises ; en janvier, relever celles qui restent hors index et leur ajouter du contenu propre | 30 min |
| 3 | Prochains guides, dans l'ordre : événement en plein air, concert en stade (étapes techniques), défilé de mode (la tâche mensuelle les reprend) | 1 h chacun |

## En attente d'une décision

| Sujet | Question | Ma recommandation |
|---|---|---|
| Relevé IA | Perplexity exige un compte : le relevé mensuel ne mesure plus les IA | Passer le relevé sur le Mode IA de Google en navigation privée, sans compte : il cite déjà ESE en premier sur la direction technique |
| Visite 3D du FDL | Hébergée sur le site ESE, sans CSP, bibliothèques externes | La déplacer sur le site du FDL dès qu'il est prêt, sinon la laisser telle quelle (adresse non indexée) |
| Tirets longs | Étiquettes du design (« 02 — Nos métiers ») avec tiret long | Garder : ce sont des étiquettes de maquette validée, pas du texte rédigé |
| Études de cas | 6 références sur 19 ont une fiche détaillée | Choisir les deux références qui reviennent le plus en rendez-vous client, puis fournir dates, jauges et périmètre ESE |
| Journal en anglais | Le Journal n'existe qu'en français | Ne pas traduire pour l'instant : 20 pages anglaises existantes restent hors index, les faire indexer d'abord |
| Venue du Pape dans le guide régisseur général | La tâche du 10/12 la signale comme contraire à la consigne | La garder sur le site : la consigne vise les posts, la référence a sa propre fiche en ligne |

## Règles à ne pas perdre

- Aucun fait inventé : références, chiffres et règles viennent du site ou de Légifrance.
- ESE « rédige » les notices de sécurité. Beat Per Light est un partenaire régulier. Pas de mention de la venue du Pape dans les posts.
- Pas de livrables clients sur le site. Pas de marque IA dans les fichiers image.
- Titres de 65 caractères au plus, descriptions de 170 au plus.

## Ménage du 5 décembre 2026

- 66 images jamais appelées retirées de `public/images` (18,7 Mo). Copie dans `ese-site-audit/images-retirees-2026-12-05.zip`, et dans l'historique git.
- Les quatre logos à la racine de `public` sont gardés : aucune page ne les appelle, mais une signature de mail ou une fiche externe peut pointer dessus.
- Branches déjà fusionnées supprimées sur GitHub. L'ancien site V2 reste accessible par l'étiquette `sauvegarde-site-v2-2026-10-13`.
