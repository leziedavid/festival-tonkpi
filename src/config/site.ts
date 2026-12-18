/**
 * Configuration technique du site (URL, langue, réseaux).
 * Le contenu éditorial du festival vit dans `src/data`, pas ici.
 */
export const siteConfig = {
  name: "Festival Tonkpi Nihidaley",
  shortName: "Tonkpi Nihidaley",
  tagline: "Le Festival des Arts et de la Culture Dan",
  description:
    "Site officiel du Festival Tonkpi Nihidaley, le Festival des Arts et de la Culture Dan : histoire, éditions, programme, galerie et patrimoine de la région du Tonkpi (Man, Côte d'Ivoire).",
  /**
   * URL publique : NEXT_PUBLIC_SITE_URL (domaine officiel, voir .env.example), sinon le domaine
   * de production Vercel (variable système exposée automatiquement), sinon le serveur local.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  /** Adresse qui reçoit les messages du formulaire (NEXT_PUBLIC_CONTACT_EMAIL) ; absente, le formulaire reste désactivé. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  locale: "fr_CI",
  language: "fr",
  country: "Côte d'Ivoire",
  region: "Tonkpi",
  city: "Man",
  /** Image de partage (1200 × 630), générée par scripts/organize-images.mjs depuis archives-photos/partage/. */
  ogImage: "/images/og/default.jpg",
  keywords: [
    "Festival Tonkpi Nihidaley",
    "Tonkpi Nihidaley",
    "Festival des Arts et de la Culture Dan",
    "culture Dan",
    "masques Dan",
    "Man",
    "Tonkpi",
    "Côte d'Ivoire",
    "festival des arts",
    "patrimoine",
    "tourisme",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
