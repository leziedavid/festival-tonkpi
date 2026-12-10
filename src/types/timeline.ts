import type { ImageAsset, VerificationStatus } from "./common";

/** Jalon de la frise chronologique (éditions ou faits marquants). */
export interface TimelineEntry {
  id: string;
  year: number;
  title: string;
  subtitle?: string;
  description?: string;
  href?: string;
  image?: ImageAsset;
  /** Couleur d'accent (identité d'édition). */
  accent?: string;
  status: VerificationStatus;
}
