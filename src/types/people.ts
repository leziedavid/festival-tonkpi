import type { EntityId, ImageAsset, RichText, SocialLink, Source, VerificationStatus } from "./common";

export type PersonRole =
  | "initiateur"
  | "officiel"
  | "invite-honneur"
  | "conferencier"
  | "artiste"
  | "artisan"
  | "autorite-coutumiere"
  | "organisateur";

/** Invité, intervenant ou artiste. */
export interface Speaker {
  id: EntityId;
  name: string;
  role: PersonRole;
  /** Fonction affichée, ex. « Ministre », « Chef de canton ». */
  title?: string;
  organization?: string;
  bio?: RichText;
  photo?: ImageAsset;
  socials?: SocialLink[];
  editionYears: number[];
  status: VerificationStatus;
}

/** Jalons du parcours de l'initiateur. */
export interface BiographyMilestone {
  period: string;
  title: string;
  description?: string;
  status: VerificationStatus;
}

/** Initiateur du festival (page dédiée). */
export interface Initiator {
  id: EntityId;
  name: string;
  honorific?: string;
  currentTitle?: string;
  photo?: ImageAsset;
  shortBio: string;
  biography: RichText;
  biographyStatus: VerificationStatus;
  vision: RichText;
  visionStatus: VerificationStatus;
  /** Citation authentique et sourcée uniquement. */
  quote?: { text: string; source: Source };
  roleInFestival: RichText;
  milestones: BiographyMilestone[];
  sources: Source[];
}

/** Témoignage de visiteur, artiste ou partenaire. */
export interface Testimonial {
  id: EntityId;
  quote: string;
  author: string;
  authorRole?: string;
  photo?: ImageAsset;
  editionYear?: number;
  status: VerificationStatus;
}
