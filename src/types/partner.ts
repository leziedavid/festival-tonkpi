import type { EntityId, ImageAsset, VerificationStatus } from "./common";

export type SponsorTier = "officiel" | "or" | "argent" | "bronze" | "soutien";
export type PartnerKind = "institutionnel" | "media" | "technique" | "culturel" | "prive";

export interface Partner {
  id: EntityId;
  name: string;
  kind: PartnerKind;
  logo?: ImageAsset;
  website?: string;
  editionYears: number[];
  status: VerificationStatus;
}

export interface Sponsor extends Omit<Partner, "kind"> {
  tier: SponsorTier;
}
