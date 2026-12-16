import type { Link } from "./common";
import type { CultureTopicKey } from "./culture";

/** Sections disponibles sur la page d'accueil. */
export type HomeSectionKey =
  | "festival"
  | "tonkpi"
  | "peuple-dan"
  | "region"
  | "initiateur"
  | "chiffres"
  | "timeline"
  | "actualites"
  | "edition-en-cours"
  | "programme"
  | "invites"
  | "artisans"
  | "expositions"
  | "partenaires"
  | "galerie"
  | "temoignages"
  | "faq"
  | "cta";

/** Textes et réglages d'une section de l'accueil. */
export interface HomeSectionConfig {
  key: HomeSectionKey;
  /** `false` : section masquée sans toucher au code. */
  enabled: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Lien « Voir tout » ou action principale. */
  link?: Link;
  /** Liste vide : « placeholder » affiche un message « à venir », « hide » masque la section. */
  whenEmpty?: "placeholder" | "hide";
  /** Message de l'état vide. */
  emptyMessage?: string;
  /** Nombre maximal d'éléments affichés. */
  limit?: number;
}

/** Contenu éditorial de l'accueil. */
export interface HomeContent {
  hero: {
    highlight: string;
    primaryCta: Link;
    secondaryCta: Link;
  };
  /** Mots du bandeau défilant sous le hero. */
  marquee: string[];
  /** Rubriques Culture Dan mises en avant. */
  featuredCultureTopics: CultureTopicKey[];
  cta: { eyebrow: string; title: string; description: string; primary: Link; secondary: Link };
  /** Sections dans l'ordre d'affichage. */
  sections: HomeSectionConfig[];
}
