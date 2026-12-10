import type { EntityId, RichText } from "./common";

/** Rubriques du récit d'une édition, dans l'ordre d'affichage (la galerie est rendue à part). */
export type ChronicleSectionKey =
  | "presentation"
  | "theme"
  | "objectifs"
  | "activites"
  | "deroulement"
  | "invites"
  | "expositions"
  | "village-artisanal"
  | "forum"
  | "colloque"
  | "animations"
  | "spectacles"
  | "bilan";

/**
 * Origine d'un texte :
 * - `sourced` : rédigé à partir d'articles de presse ou d'archives (les faits sont vérifiables) ;
 * - `editorial` : texte de présentation rédigé pour le site, sans nom, chiffre ni date inventés.
 */
export type ChronicleBasis = "sourced" | "editorial";

/** Un temps fort du déroulement (une journée ou un moment de l'édition). */
export interface ChronicleMoment {
  /** « Mercredi 13 décembre », « Ouverture », « Clôture »... */
  label: string;
  text: string;
  basis: ChronicleBasis;
}

export interface ChronicleSection {
  key: ChronicleSectionKey;
  paragraphs: RichText;
  /** Liste à puces (objectifs, activités, invités). */
  items?: string[];
  /** Temps forts, pour la rubrique « déroulement ». */
  moments?: ChronicleMoment[];
  basis: ChronicleBasis;
  /** Articles de presse (ids de press.ts) sur lesquels s'appuie le texte. */
  articleIds?: EntityId[];
}

/** Récit complet d'une édition : ce qui permet au visiteur de « revivre » le festival. */
export interface EditionChronicle {
  editionYear: number;
  sections: ChronicleSection[];
}
