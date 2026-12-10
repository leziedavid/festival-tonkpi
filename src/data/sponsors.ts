import type { Sponsor, SponsorTier } from "@/types";

/** Sponsors : liste officielle à fournir par le comité. */
export const sponsors: Sponsor[] = [];

/** Ordre et libellés des niveaux de sponsoring. */
export const sponsorTiers: { tier: SponsorTier; label: string }[] = [
  { tier: "officiel", label: "Partenaires officiels" },
  { tier: "or", label: "Sponsors Or" },
  { tier: "argent", label: "Sponsors Argent" },
  { tier: "bronze", label: "Sponsors Bronze" },
  { tier: "soutien", label: "Avec le soutien de" },
];
