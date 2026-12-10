/**
 * Types partagés par tout le domaine.
 *
 * Principe : une donnée non vérifiée n'est jamais présentée comme un fait.
 * Elle porte `status: "to-document"` et les composants affichent « À documenter ».
 */

/** Fiabilité d'une information. */
export type VerificationStatus =
  /** Confirmé par une source officielle ou de presse. */
  | "verified"
  /** Rédigé pour le site, à faire valider par le comité du festival. */
  | "draft"
  /** Information manquante dans les archives publiques. */
  | "to-document";

/** Source documentaire d'une information. */
export interface Source {
  label: string;
  url?: string;
  /** Date de consultation ou de publication (ISO 8601). */
  date?: string;
}

/** Identifiant stable, utilisé pour les relations entre collections (futur ID d'API). */
export type EntityId = string;

/** Image servie depuis /public ou, plus tard, depuis un CDN. */
export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: string;
  /** Point focal pour le recadrage CSS (object-position), ex. « 50% 30% ». */
  focalPoint?: string;
}

/** Période (dates ISO 8601, ex. « 2026-02-12 »). */
export interface DateRange {
  start: string;
  end: string;
}

export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export type SocialNetwork = "facebook" | "instagram" | "youtube" | "tiktok" | "x" | "linkedin" | "whatsapp";

export interface SocialLink {
  network: SocialNetwork;
  url: string;
  handle?: string;
}

/** Bloc de texte enrichi minimal (paragraphes), compatible avec un futur CMS. */
export type RichText = string[];
