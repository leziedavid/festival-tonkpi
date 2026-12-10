import type { Article } from "@/types";
import { photoAt } from "./photos.ts";

/**
 * Actualités publiées par le site, fondées uniquement sur des faits confirmés par la presse
 * (articles cités dans le corps du texte). Date de publication : mise en ligne du site.
 * Images : public/images/actualites/<slug>.jpg (copies rangées par scripts/organize-images.mjs).
 */
const PUBLISHED = "2026-12-10";
const cover = (slug: string, photoId: string, focal?: string) => photoAt(photoId, `actualites/${slug}.jpg`, focal);

export const news: Article[] = [
  {
    id: "news-ouverture-2026",
    slug: "ouverture-9e-edition-colloque-centre-bethanie",
    title: "La 9e édition s'ouvre par un colloque au Centre Béthanie",
    excerpt: "Le 9 décembre 2026, le Festival Tonkpi Nihidaley a ouvert sa neuvième édition à Man par un colloque consacré à la culture et à la communication.",
    body: [
      "Le Festival Tonkpi Nihidaley a ouvert sa neuvième édition le mercredi 9 décembre 2026 à Man, par un colloque consacré au thème « Culture et communication », au Centre Béthanie.",
      "À l'heure de la révolution numérique, les organisateurs veulent réfléchir aux moyens d'utiliser les médias traditionnels et les outils numériques pour mieux faire connaître les richesses culturelles du peuple Dan, notamment auprès des jeunes générations et au-delà des frontières ivoiriennes.",
      "Jusqu'au 12 décembre, le programme annoncé réunit prestations artistiques, danses traditionnelles, expositions artisanales, conférences, concours culturels, espaces gastronomiques et circuits touristiques.",
      "Sources : Agence Ivoirienne de Presse ; Fraternité Matin.",
    ],
    category: "edition",
    publishedAt: PUBLISHED,
    editionYear: 2026,
    cover: cover("ouverture-9e-edition-colloque-centre-bethanie", "2026-colloque"),
    status: "verified",
  },
  {
    id: "news-theme-2026",
    slug: "theme-9e-edition-culture-et-communication",
    title: "« Culture et communication », thème de la 9e édition",
    excerpt: "Lancée le 25 juillet 2026 à Cocody, la neuvième édition interroge la manière de transmettre et de faire rayonner la culture Dan.",
    body: [
      "Le thème de la 9e édition du Festival Tonkpi Nihidaley est « Culture et communication ». La cérémonie officielle de lancement s'est tenue le samedi 25 juillet 2026 à l'Espace Latrille Event de Cocody, à Abidjan.",
      "Présidée par le ministre Abdallah Albert Toikeusse Mabri, président du conseil d'administration du festival, elle a réuni élus, cadres de la région, chefs traditionnels et acteurs du secteur culturel. La ministre de l'Éducation nationale et de l'Alphabétisation, le professeur Mariatou Koné, figurait parmi les personnalités présentes.",
      "Créé pour promouvoir et préserver le patrimoine culturel du peuple Dan, le Tonkpi Nihidaley s'est imposé comme l'un des plus importants festivals culturels de l'ouest de la Côte d'Ivoire.",
      "Source : Fraternité Matin.",
    ],
    category: "annonce",
    publishedAt: PUBLISHED,
    editionYear: 2026,
    cover: cover("theme-9e-edition-culture-et-communication", "2026-danse-lancement"),
    status: "verified",
  },
  {
    id: "news-memoire",
    slug: "le-site-officiel-memoire-du-festival",
    title: "Le site officiel, mémoire du festival depuis 2017",
    excerpt: "Neuf éditions, une histoire : le site rassemble les thèmes, les récits, les images et la revue de presse de chaque édition.",
    body: [
      "Depuis 2017, le Festival Tonkpi Nihidaley a construit une histoire riche. Ce site en devient la mémoire officielle : chaque édition dispose désormais de son récit complet, de sa galerie et de sa revue de presse.",
      "Photos, vidéos, articles et témoignages : toute contribution à la documentation des éditions passées est la bienvenue via la page Contact.",
    ],
    category: "annonce",
    publishedAt: PUBLISHED,
    cover: cover("le-site-officiel-memoire-du-festival", "2017-masque-echasses"),
    status: "verified",
  },
  {
    id: "news-theme-2025",
    slug: "retour-8e-edition-alliances-interethniques",
    title: "Retour sur la 8e édition : « Culture et alliances interethniques »",
    excerpt: "En 2025, le festival a célébré les alliances qui unissent les peuples, avec les peuples du Gontougo comme invités d'honneur.",
    body: [
      "La 8e édition a été lancée officiellement le 28 juin 2025 à Abidjan, aux Deux Plateaux, sur le thème « Culture et alliances interethniques ». Un lancement départemental a suivi à Gbatongouin.",
      "« Nihidaley est un instrument de développement. C'est un espace d'affaires, de mémoire, mais aussi d'avenir », a déclaré le ministre Abdallah Albert Toikeusse Mabri lors du lancement.",
      "Forum économique, concours culinaire, compétition de beauté Sunga et exposition artisanale ont composé le programme. Les peuples du Gontougo en étaient les invités d'honneur à Man.",
      "Sources : Le Jour Plus ; L'Avenir ; Agence Ivoirienne de Presse.",
    ],
    category: "edition",
    publishedAt: PUBLISHED,
    editionYear: 2025,
    cover: cover("retour-8e-edition-alliances-interethniques", "2025-lancement"),
    status: "verified",
  },
  {
    id: "news-jeunesse-2024",
    slug: "7e-edition-fonds-100-millions-jeunes",
    title: "7e édition : un fonds de 100 millions de FCFA pour les jeunes",
    excerpt: "À l'ouverture de la 7e édition, le ministre de la Jeunesse a annoncé un fonds annuel pour les projets des jeunes issus du festival.",
    body: [
      "Le Festival Tonkpi Nihidaley a ouvert sa septième édition le mercredi 18 décembre 2024 à Man, sur le thème « Culture et intégration ».",
      "Le ministre de la Jeunesse, de l'Emploi jeune et du Service civique, Mamadou Touré, y a annoncé un fonds de 100 millions de FCFA, renouvelable chaque année, pour financer des projets de jeunes issus du festival, complété par 410,5 millions de FCFA de financements directs pour 910 jeunes.",
      "Les danses des masques échassiers et le grand masque Guégonkpi ont émerveillé l'assistance, en présence de diplomates du Burkina Faso, du Liberia et de la Guinée et de représentants de l'UEMOA.",
      "Source : Man-info.",
    ],
    category: "edition",
    publishedAt: PUBLISHED,
    editionYear: 2024,
    cover: cover("7e-edition-fonds-100-millions-jeunes", "2024-masque-echassier", "50% 25%"),
    status: "verified",
  },
  {
    id: "news-tourisme-2023",
    slug: "6e-edition-culture-et-tourisme",
    title: "6e édition : la culture Dan, moteur du tourisme",
    excerpt: "Du 13 au 17 décembre 2023, le festival a interrogé le potentiel touristique du Tonkpi et réuni plus de 10 000 visiteurs.",
    body: [
      "La 6e édition s'est ouverte le 13 décembre 2023 au Centre Béthanie de Man par une conférence inaugurale : « Quel tourisme pour un développement durable de la région du Tonkpi ? ».",
      "Défilé de mode, animations pour les enfants et les femmes, jeux et sports patrimoniaux, concours de beauté Sunga et concours culinaire ont rythmé l'édition. Les compétitrices de Mahapleu ont remporté le concours culinaire.",
      "Selon Koaci, plus de 10 000 visiteurs et festivaliers ont pris part aux activités.",
      "Sources : Man-info ; Koaci ; FAAPA.",
    ],
    category: "edition",
    publishedAt: PUBLISHED,
    editionYear: 2023,
    cover: cover("6e-edition-culture-et-tourisme", "2023-masque-colloque"),
    status: "verified",
  },
  {
    id: "news-concours-2022",
    slug: "5e-edition-gastronomie-beaute-et-mode",
    title: "Gastronomie, beauté et mode à l'honneur de la 5e édition",
    excerpt: "Concours culinaire, concours Sanga et concours de création en pagne Dan : la 5e édition a célébré les talents du Tonkpi.",
    body: [
      "Ouverte le 7 décembre 2022 à l'espace Nihidaley, dans le quartier Grand Gbapleu à Man, la 5e édition a mis en valeur la gastronomie de la région des 18 Montagnes à travers un concours culinaire.",
      "Le concours Sanga a célébré la beauté de la femme Dan, et un concours a distingué le meilleur créateur de mode du Tonkpi à partir du pagne Dan.",
      "Son colloque était consacré au thème « Culture et religion ».",
      "Sources : Linfodrome ; Man-info.",
    ],
    category: "culture",
    publishedAt: PUBLISHED,
    editionYear: 2022,
    cover: cover("5e-edition-gastronomie-beaute-et-mode", "2022-concours-beaute", "50% 30%"),
    status: "verified",
  },
];
