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

## Composants

Vitrine avec les vraies données (y compris les états vides) : **`/design-system/composants`**.

| Dossier | Composants |
| --- | --- |
| `layout/` | `SiteHeader` (transparent → verre au défilement, menu plein écran accessible), `SiteFooter`, `NavLinks` |
| `culture/` | `CultureChapterHeader`, `CultureTopicSection` (visuel alterné, points clés) |
| `home/` | `Hero` (image ou vidéo, compte à rebours, CTA), `FestivalIntro`, `RegionIntro`, `CultureHighlights`, `TouristSites` |
| `initiator/` | `InitiatorSection` (variante `detailed` pour « Le Festival ») |
| `edition/` | `EditionHero` (identité de l'édition) + `EditionHeroSkeleton`, `EditionCard`, `EditionGrid`, `EditionPager`, `EditionOverview`, `EditionSpeech`, `EditionAwards`, `EditionReview` (bilan + sources), `EditionThemes` (liste année / thème) |
| `timeline/` | `Timeline` (alternée sur desktop) |
| `programme/` | `Programme` (onglets par jour ; cartes « à venir » tant qu'aucune session n'est publiée), `ProgrammeDay`, `ProgrammeFormats` |
| `speaker/` | `GuestGrid`, `SpeakerCard` |
| `gallery/` | `Gallery` (mosaïque + visionneuse clavier, focus rendu à la vignette), `GallerySection`, `AlbumIndex`, `VideoGallery` (lecteur « façade ») |
| `presse/` | `ArticleList`, `ArticleCard`, `ArticleBody`, `ArticleSkeleton`, `PressList`, `PressKit` |
| `participation/` | `ParticipationOptions` (cartes ancrées), `ParticipationSteps` |
| `business/` | `BusinessForum`, `ForumHistory` |
| `exhibition/` | `ExhibitionGrid` (icône et années de présence par carte, `emptyAction`) + adaptateurs `fromExhibition`, `fromArtisan`, `fromVillage` |
| `common/` | `Statistics`, `Countdown`, `FAQ` (+ JSON-LD), `Testimonials`, `SponsorGrid`, `Contact`, `CtaBanner`, `PageHeader`, `Breadcrumbs` (+ JSON-LD), `MediaImage`, `StatusBadge`, `EmptyState`, `AppLink`... |

Conventions des sections :
- `RegionIntro`, `CultureHighlights` et `TouristSites` acceptent un `id` (identifiants uniques par page) ;
- `PageHeader` accepte `mountainsClassName` : les montagnes prennent la couleur de la section suivante ;
- toutes acceptent `title`, `eyebrow`, `description`, `tone`, `id` et **`hidden`** (section activable) ;
- liste vide : `emptyMessage` affiche « à venir » ; `emptyMessage={false}` masque la section ;
- `Statistics` masque les chiffres inconnus ; `Testimonials` disparaît sans témoignage authentique ;
- `MediaImage` affiche un dégradé + motif tant qu'aucune photo n'est fournie ;
- les slogans non officiels portent la mention « Slogan proposé ».
- Réseaux sociaux : le jeu Solar n'a pas de logos de marques ; icône générique + nom du réseau.

## Page d'accueil

L'ordre, les titres et l'affichage de chaque section se règlent dans **`src/data/home.ts`** (`sections`) :
`enabled` active ou masque une section, `whenEmpty` choisit entre « à venir » (`placeholder`) et masquage (`hide`),
`limit` borne le nombre d'éléments. `src/app/page.tsx` associe chaque clé à son composant, sans aucune donnée en dur.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil pilotée par `src/data/home.ts` |
| `/editions` | En-tête, chiffres, chronologie officielle, grille des éditions, appel aux archives |
| `/editions/[slug]` | Fiche d'édition aux couleurs de son identité, prérendue pour chaque année. Chaque section (discours, chiffres, programme, invités, artistes, forum, expositions, palmarès, partenaires, galerie, vidéos, presse, témoignages, bilan) disparaît tant que ses données manquent ; les sources sont toujours citées. Le paramètre d'URL est lu sous `<Suspense>` (navigation instantanée). |
| `/programme` | Programme de l'édition en cours (journées, onglets dès que les sessions sont publiées), grands rendez-vous issus du programme 2017 (`programmeFormats`, source citée), appel à participation |
| `/business-forum` | Forum économique : secteurs d'opportunité, territoire (`RegionIntro`), historique du forum année par année avec le prochain rendez-vous, appel aux partenaires |
| `/expositions` | Expositions, villages thématiques (`#villages`), artisans (`#artisans`, état vide avec « Devenir exposant »), patrimoine Dan, appel aux exposants |
| `/participer` | Profils de participation avec ancres (`#visiteur`, `#exposant`...), démarche en 3 étapes, FAQ pratique (+ JSON-LD), appel au contact |
| `/presse` | Actualités, revue de presse (liens à retrouver signalés), espace médias (`PressKit`, documents à venir) et accréditation (`#accreditation`) |
| `/presse/actualites/[slug]` | Actualité prérendue : en-tête, corps en colonne de lecture, lien vers l'édition liée, « À lire aussi », JSON-LD NewsArticle, OpenGraph `article`, présente dans le sitemap |
| `/galerie` | Index des albums par édition (`AlbumIndex`, couleurs de l'édition, « Photos à venir »), une mosaïque par album rempli (`#album-<année>`), vidéos si disponibles, appel aux photos |
| `/culture-dan` | Sommaire, territoire, puis trois chapitres (`cultureChapters` : un peuple, des arts vivants, une terre) ; une section par rubrique ancrée sur sa clé (`#masques`, `#montagnes`, `#sites`...), sites touristiques, appel au festival |
| `/le-festival` | Mission et valeurs, initiateur détaillé (`#initiateur` : biographie, vision, jalons), « une édition, un thème » (`EditionThemes`), chiffres, FAQ du festival, appel à participer |
| `/contact` | Coordonnées, formulaire (objet présélectionné par `?objet=presse`, `archives`, `partenariat`, `exposant`, `benevole`... voir `data/contact.ts`), raccourcis vers Presse, Participer et Programme |
| `404` | `src/app/not-found.tsx`, page d'erreur aux couleurs du festival |

## Performance

Mesures Lighthouse (build de production, page d'accueil) : mobile **89–94** / desktop **100** en performance,
**100** en accessibilité et SEO. Choix qui comptent :
- motifs décoratifs en tuile SVG `background-image` (un grand `<svg><pattern>` coûtait plusieurs secondes sur mobile) ;
- Fraunces limitée à l'axe de graisse (sans SOFT/opsz) ;
- ordinaux écrits « 9e » dans les données et mis en exposant par `<OrdinalText>` : les caractères « ᵉ ʳ »
  imposaient le chargement des polices latin-ext.

## Chronologie des éditions

Chronologie du comité recoupée avec la presse (décembre 2026). La presse désigne 2021 comme
4e édition et 2022 comme 5e : il n'y a pas eu d'édition en 2020 (cause non documentée).
Les liens de chaque source sont dans `src/data/editions.ts` et `src/data/press.ts`.

| Édition | Année | Thème | Dates | Statut |
| --- | --- | --- | --- | --- |
| 1re | 2017 | Culture et développement : enjeux et perspectives pour la région du Tonkpi | À documenter | Officiel |
| 2e | 2018 | Culture et cohésion sociale | À documenter | Officiel |
| 3e | 2019 | Paix et culture (presse : « La culture et la paix ») | 8–14 déc. 2019 | Officiel |
| — | 2020 | Pas d'édition | — | Presse |
| 4e | 2021 | Culture et hospitalité (variante : « Cohésion et hospitalité ») | 8–12 déc. 2021 | À confirmer |
| 5e | 2022 | Non retrouvé (colloque : « Culture et religion ») | Ouverture le 7 déc. 2022 | À confirmer |
| 6e | 2023 | Culture et tourisme (presse : « Tourisme et culture ») | Ouverture le 13 déc. 2023 | Officiel |
| 7e | 2024 | Culture et intégration | 18–22 déc. 2024 (annoncé 11–15) | À confirmer |
| 8e | 2025 | Culture et alliances interethniques | Décembre 2025 | Officiel |
| 9e | 2026 | Culture et Communication | 9–12 déc. 2026 | Officiel |

Chaque édition aura sa propre identité visuelle (couleurs, bannière, slogan).

## Feuille de route

1. ✅ Initialisation et architecture
2. ✅ Design system (couleurs, typographie, composants de base)
3. ✅ Fichiers `data` et interfaces TypeScript
4. ✅ Composants réutilisables
5. ✅ Page d'accueil
6. Autres pages, une par une
7. Contenus, images et données historiques

## Formulaire de contact

Sans backend, le formulaire prépare un e-mail dans la messagerie du visiteur. Il reste désactivé tant qu'aucune adresse n'est configurée : renseigner `NEXT_PUBLIC_CONTACT_EMAIL` (voir `.env.example`) ou ajouter un canal `email` dans `festival.contacts` (`src/data/festival.ts`).

## Images

Rangées par dossier dans `public/images` (voir `public/images/LISEZMOI.md`). Photos de référence :
`public/images/gallery/<année>/`, décrites dans `src/data/photos.ts` ; copies par rubrique créées par
`node scripts/organize-images.mjs` (bannières d'édition, diaporama d'accueil, en-têtes de page, culture,
initiateur, bénévoles, image de partage). Dans les données, `photoAt(id, dossier)` sert la copie rangée
avec la description et le crédit de la photo de référence.
