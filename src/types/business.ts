import type { DateRange, EntityId, ImageAsset, RichText, VerificationStatus } from "./common";

export interface InvestmentSector {
  id: EntityId;
  name: string;
  /** Nom d'icône Solar. */
  icon: string;
  description: string;
  status: VerificationStatus;
}

/** Rencontre B2B, panel ou atelier du forum. */
export interface BusinessMeeting {
  id: EntityId;
  title: string;
  format: "panel" | "b2b" | "atelier" | "keynote" | "visite-terrain";
  description?: string;
  speakerIds?: EntityId[];
  startTime?: string;
}

/** Forum économique adossé à une édition. */
export interface BusinessForum {
  id: EntityId;
  editionYear: number;
  title: string;
  description: RichText;
  dates?: DateRange;
  venue?: string;
  sectorIds: EntityId[];
  meetings: BusinessMeeting[];
  cover?: ImageAsset;
  status: VerificationStatus;
}
