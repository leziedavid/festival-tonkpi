import type { EntityId, ImageAsset, RichText, VerificationStatus } from "./common";

export type ExhibitionCategory = "photographie" | "sculpture" | "peinture" | "masques" | "artisanat" | "patrimoine" | "autre";

export interface Exhibition {
  id: EntityId;
  title: string;
  category: ExhibitionCategory;
  description?: RichText;
  curator?: string;
  venue?: string;
  cover?: ImageAsset;
  images?: ImageAsset[];
  editionYears: number[];
  status: VerificationStatus;
}

export type CraftCategory = "sculpture" | "tissage" | "poterie" | "vannerie" | "forge" | "bijoux" | "autre";

export interface Artisan {
  id: EntityId;
  name: string;
  craft: CraftCategory;
  origin?: string;
  description?: string;
  photo?: ImageAsset;
  editionYears: number[];
  status: VerificationStatus;
}

export type VillageKind = "festival" | "artisanal" | "gastronomique" | "culturel" | "enfants" | "autre";

/** Espace thématique du site du festival (« Village du festival », etc.). */
export interface Village {
  id: EntityId;
  name: string;
  kind: VillageKind;
  description?: string;
  cover?: ImageAsset;
  editionYears: number[];
  status: VerificationStatus;
}
