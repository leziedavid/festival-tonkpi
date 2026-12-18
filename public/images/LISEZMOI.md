# Images du site : rangement par dossier

Chaque dossier contient **tout ce que sa rubrique affiche**. Une même photo peut donc
exister en plusieurs exemplaires (doublons voulus) : c'est ce qui permet de remplacer une
image d'une rubrique sans toucher aux autres.

| Dossier | Contenu | Pour remplacer / ajouter |
| --- | --- | --- |
| `gallery/<année>/` | **Photos de référence** de chaque édition (`<année>-<sujet>.jpg`), albums de la galerie | Déposer la photo, puis l'ajouter dans `src/data/photos.ts` (description, crédit) |
| `editions/<année>/banniere.jpg` | Bannière de la page de l'édition et de sa carte | Remplacer `banniere.jpg` (format paysage) |
| `banners/accueil/01.jpg … 03.jpg` | Diaporama de la page d'accueil (photos d'au moins 1 300 px de large, sinon floues en plein écran) | Remplacer un fichier numéroté |
| `banners/festival/diptyque-1.jpg, -2.jpg` | Diptyque « Le festival » (accueil et page Le Festival) | Remplacer (format portrait) |
| `banners/pages/<page>.jpg` | Photo d'en-tête de chaque page (editions, programme, contact…) | Remplacer le fichier de la page |
| `culture/<rubrique>/` | Rubriques de la page Culture Dan (masques, danse, musique, traditions, vetements, fetes, gastronomie) | Déposer la photo, puis l'ajouter à la rubrique dans `src/data/culture.ts` |
| `villages/<village>.jpg` | Couverture de chaque village thématique (page Expositions) | Remplacer le fichier du village |
| `exhibitions/stands/` | Galerie « Stands et produits du terroir » (page Expositions) | Ajouter la photo dans `gallery/<année>/` avec l'étiquette `stands` dans `src/data/photos.ts` et une ligne dans `COPIES`, puis relancer le script |
| `presse/<année>/` | Photos de la revue de presse, trois par édition (page Presse) | Changer `photoIds` dans `src/data/press.ts`, puis relancer le script |
| `destination/` | Sites touristiques « Destination Tonkpi » (Wikimedia Commons, licences libres) | Remplacer le fichier, mettre à jour `destination/SOURCES.md` et le crédit dans `src/data/culture.ts` |
| `patrimoine/` | Masques, villages et pagne Dan pour les expositions et la page Culture Dan (Wikimedia Commons) | Remplacer le fichier, mettre à jour `patrimoine/SOURCES.md` et le crédit dans `src/data/culture.ts` |
| `initiator/portrait.jpg` | Portrait de l'initiateur | Remplacer (photo officielle attendue) |
| `benevoles/<année>/` | Photos des bénévoles (section « Nos bénévoles » de la page Participer) | Déposer dans `gallery/<année>/` avec le nom `<année>-benevole-<n>.jpg`, puis relancer le script |
| `og/default.jpg` | Image de partage sur les réseaux sociaux (1200 × 630) | Remplacer `archives-photos/partage/apercu-site.webp`, puis relancer le script |
| `artisans/`, `speakers/`, `sponsors/`, `partners/`, `news/` | En attente de contenus | — |

## Après un ajout ou un remplacement

```bash
node scripts/organize-images.mjs
```

Le script :
1. optimise les photos trop lourdes de `gallery/` (1600 px max) et met l'original de côté dans `archives-photos/originaux/` ;
2. recopie chaque photo de référence dans les dossiers des rubriques (liste `COPIES` du script) ;
3. regroupe les photos de bénévoles dans `benevoles/<année>/` ;
4. régénère l'image de partage `og/default.jpg` depuis `archives-photos/partage/apercu-site.webp`.

Crédits : chaque photo garde son crédit (média ou « Bénévoles du festival ») dans `src/data/photos.ts`.
Les photos de presse restent soumises à l'accord des médias.
