import type { Article } from "@/types";

/**
 * Actualités publiées par le site. Contenus fondés uniquement sur des faits confirmés.
 * Date de publication : mise en ligne du site.
 */
export const news: Article[] = [
  {
    id: "news-theme-2026",
    slug: "theme-9e-edition-culture-et-communication",
    title: "« Culture et Communication », thème de la 9ᵉ édition",
    excerpt: "La neuvième édition du Festival Tonkpi Nihidaley s'intéresse à la manière de transmettre et de faire rayonner la culture Dan.",
    body: [
      "Le thème de la 9ᵉ édition du Festival Tonkpi Nihidaley est « Culture et Communication ».",
      "Programme, invités et dates seront publiés sur ce site dès leur annonce officielle.",
    ],
    category: "annonce",
    publishedAt: "2026-12-10",
    editionYear: 2026,
    status: "verified",
  },
  {
    id: "news-memoire",
    slug: "le-site-officiel-memoire-du-festival",
    title: "Le site officiel, mémoire du festival depuis 2017",
    excerpt: "Neuf éditions, une histoire : le site rassemble les thèmes, les images et les témoignages de chaque édition.",
    body: [
      "Depuis 2017, le Festival Tonkpi Nihidaley a construit une histoire riche. Ce site en devient la mémoire officielle.",
      "Photos, vidéos, articles et témoignages : toute contribution à la documentation des éditions passées est la bienvenue via la page Contact.",
    ],
    category: "annonce",
    publishedAt: "2026-12-10",
    status: "verified",
  },
  {
    id: "news-theme-2025",
    slug: "retour-8e-edition-alliances-interethniques",
    title: "Retour sur la 8ᵉ édition : « Culture et alliances interethniques »",
    excerpt: "En 2025, le festival a célébré les alliances qui unissent les peuples et fondent le vivre-ensemble.",
    body: ["La 8ᵉ édition s'est tenue sur le thème « Culture et alliances interethniques »."],
    category: "edition",
    publishedAt: "2026-12-10",
    editionYear: 2025,
    status: "verified",
  },
];
