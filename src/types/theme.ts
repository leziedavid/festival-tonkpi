/** Ambiance de fond d'une section ; redéfinit localement les couleurs sémantiques. */
export type SectionTone =
  | "light"
  | "sand"
  | "white"
  | "dark"
  | "forest"
  | "indigo"
  | "laterite"
  | "edition";

/** Motifs décoratifs disponibles (SVG originaux, inspirés de la géométrie Dan). */
export type MotifVariant = "losanges" | "montagnes" | "points" | "tissage";

/**
 * Identité visuelle propre à une édition : chaque année du festival
 * possède ses couleurs, appliquées via <EditionThemeScope />.
 * Couleurs au format hexadécimal ; les couples doivent respecter WCAG AA.
 */
export interface EditionTheme {
  /** Couleur dominante (boutons, liens, éléments actifs). */
  primary: string;
  /** Texte posé sur `primary`. */
  primaryForeground: string;
  /** Accent lumineux (chiffres, filets, détails). */
  accent: string;
  /** Fond des sections immersives (bannière, chiffres). */
  surface: string;
  /** Texte posé sur `surface`. */
  surfaceForeground: string;
  /** Motif signature de l'édition. */
  motif: MotifVariant;
}
