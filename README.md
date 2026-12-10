# Festival Tonkpi Nihidaley : site officiel

Vitrine numérique et mémoire officielle du **Festival Tonkpi Nihidaley**,
le Festival des Arts et de la Culture Dan (région du Tonkpi, Man, Côte d'Ivoire).

Frontend seul : Next.js (App Router), TypeScript, TailwindCSS v4, shadcn/ui (Radix),
Framer Motion, `next/image`, `next/font`, icônes **Solar** via `@iconify/react` (jamais Lucide).

## Démarrer

```bash
npm install
cp .env.example .env.local   # renseigner NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
npm run build                # build de production (échoue sur toute erreur TypeScript)
npm run check:data           # contrôle d'intégrité des données
```

## Architecture

```
src/
  app/                 Routes (App Router) : pages, layout, robots.ts, sitemap.ts
  components/
    ui/                Primitives shadcn/ui (Button, Badge, Accordion, Sheet...)
    common/            Briques transverses (SectionHeading, Container, Reveal...)
    layout/            Header, Footer, navigation mobile
    home/              Sections de la page d'accueil
    edition/           Sections d'une page d'édition
    programme/         Programme, journées, sessions
    speaker/           Invités, artistes, intervenants
    gallery/           Galerie photo et vidéo
    exhibition/        Expositions, artisans, villages
    business/          Business Forum
    presse/            Actualités, articles, médias
    timeline/          Frise chronologique des éditions
    culture/           Culture Dan
    initiator/         Présentation de l'initiateur
    seo/               JSON-LD, fil d'Ariane
  config/              Configuration technique (URL, langue), jetons documentés
  data/                Contenus typés (éditions, culture, presse...) : source unique
  services/            Accès asynchrone aux données : seul point d'entrée des pages
  hooks/               Hooks React réutilisables
  lib/                 Utilitaires (cn, SEO, polices, icônes)
  styles/              globals.css et design system
  types/               Interfaces TypeScript du domaine
public/
  images/{banners,editions/<année>,gallery/<année>,culture,initiator,...}
  videos/  documents/  logos/  icons/
```

## Règles du projet

- **Aucune donnée dans les composants.** Les composants reçoivent des props ; les pages lisent
  `src/data`. Pour brancher une API (NestJS, Spring Boot), on remplace l'implémentation des
  fichiers `src/data` (ou d'une couche `lib/api` qui garde les mêmes types) sans toucher aux composants.
- **Types d'abord.** Toute donnée est décrite dans `src/types`.
- **Icônes Solar uniquement** : `import { Icon } from "@iconify/react"` puis
  `<Icon icon="solar:..." />`. `npm run icons` (lancé avant `dev` et `build`) génère un
  sous-ensemble hors ligne des icônes utilisées : aucun appel réseau à l'API Iconify.
- **Sections activables** : chaque section accepte des props et peut être masquée (voir étape 4).
- **Accessibilité** : lien d'évitement, contrastes AA, navigation clavier, `aria-*` sur les contrôles.
- **SEO** : `buildMetadata()` pour chaque page, JSON-LD via `<JsonLd />`, sitemap et robots générés.

## Données

Flux : `src/data` → `src/services` (fonctions `async`) → pages `src/app` → composants (props).

- **Types** (`src/types`) : `Edition`, `EditionDetails`, `ProgrammeDay`, `Speaker`, `Initiator`,
  `Exhibition`, `Artisan`, `Village`, `BusinessForum`, `Article`, `PressArticle`, `GalleryAlbum`,
  `Video`, `Partner`, `Sponsor`, `Statistic`, `TimelineEntry`, `CultureTopic`, `FaqItem`...
- **Relations par identifiant** (`guestIds`, `sponsorIds`...) résolues par
  `getEditionDetails(slug)`, exactement comme le ferait une API.
- **Fiabilité** : chaque fiche porte un `status` : `verified` (sourcé), `draft` (rédigé pour le
  site, à valider), `to-document` (absent des archives). Aucune donnée n'est inventée : chiffres
  inconnus à `null`, thèmes non retrouvés absents, slogans marqués `sloganIsOfficial: false`.
- **Contrôle** : `npm run check:data` (lancé avant chaque build) vérifie les contrastes des
  identités d'édition, l'unicité des identifiants, la cohérence des statuts et les relations.
- **Brancher une API** : remplacer le corps des fonctions de `src/services` (voir son README).

## Design system

Référentiel visuel consultable sur **`/design-system`** (page non indexée).

- **Palette** (`src/styles/globals.css`) : `laterite` (principale), `ocre` (prestige), `foret`
  (nature, montagnes de Man), `indigo` (institutionnel), `kola` (neutres chauds). Tous les couples
  texte/fond utilisés atteignent WCAG AA (≥ 4,5:1).
- **Typographie** : Fraunces (titres) + Manrope (texte), échelle fluide `text-display-{sm..2xl}`, `text-lead`.
- **Tons de section** : `<Section tone="light|sand|white|dark|forest|indigo|laterite|edition">`
  redéfinit les couleurs sémantiques ; boutons, textes et pastilles s'adaptent seuls.
- **Identité d'édition** : `<EditionThemeScope theme={...}>` fournit `--edition-*`
  (`bg-edition-primary`, `text-edition-accent`, ton `edition`, bouton `variant="edition"`).
- **Motifs originaux** : `<MotifPattern variant="losanges|montagnes|points|tissage" />`,
  `<MotifBand />`, `<MotifDivider />`.
- **Animations** : `<Reveal>`, `<RevealGroup>` / `<RevealItem>` (Framer Motion en `LazyMotion`,
  réglage « réduire les animations » respecté). Ne pas animer le titre principal d'une page (LCP).
- **Composants de base** : `Container`, `Section`, `SectionHeading`, `Eyebrow`, `Logo`, `Emblem`,
  et shadcn/ui restylés (`Button` : default, gold, edition, outline, light, glass… ; `Badge` : gold,
  forest, indigo, laterite, edition, glass, `pending` pour « À documenter »).

L'emblème actuel est un dessin provisoire : il sera remplacé par le logo officiel (`public/logos`).

## Chronologie officielle des éditions

| Édition | Année | Thème | Statut |
| --- | --- | --- | --- |
| 1ʳᵉ | 2017 | Culture et développement : enjeux et perspectives pour la région du Tonkpi | Officiel |
| 2ᵉ | 2018 | Culture et cohésion sociale | Officiel |
| 3ᵉ | 2019 | Paix et culture | Officiel |
| 4ᵉ | 2020 | Non retrouvé (édition perturbée par la COVID-19) | À documenter |
| 5ᵉ | 2021 | Non retrouvé | À documenter |
| 6ᵉ | 2023 | Culture et tourisme | Officiel |
| 7ᵉ | 2024 | Non confirmé | À documenter |
| 8ᵉ | 2025 | Culture et alliances interethniques | Officiel |
| 9ᵉ | 2026 | Culture et Communication | Officiel |

Chaque édition aura sa propre identité visuelle (couleurs, bannière, slogan).

## Feuille de route

1. ✅ Initialisation et architecture
2. ✅ Design system (couleurs, typographie, composants de base)
3. ✅ Fichiers `data` et interfaces TypeScript
4. Composants réutilisables
5. Page d'accueil
6. Autres pages, une par une
7. Contenus, images et données historiques
