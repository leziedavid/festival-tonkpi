import type { Partner, Sponsor, SponsorTier } from "@/types";
import { partners } from "@/data/partners";
import { sponsors, sponsorTiers } from "@/data/sponsors";

export async function getPartners(editionYear?: number): Promise<Partner[]> {
  return editionYear ? partners.filter((p) => p.editionYears.includes(editionYear)) : partners;
}

/** Sponsors regroupés par niveau, dans l'ordre d'affichage ; niveaux vides exclus. */
export async function getSponsorsByTier(
  editionYear?: number,
): Promise<{ tier: SponsorTier; label: string; sponsors: Sponsor[] }[]> {
  const list = editionYear ? sponsors.filter((s) => s.editionYears.includes(editionYear)) : sponsors;
  return sponsorTiers
    .map(({ tier, label }) => ({ tier, label, sponsors: list.filter((s) => s.tier === tier) }))
    .filter((group) => group.sponsors.length > 0);
}
