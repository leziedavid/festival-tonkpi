import type { TimelineEntry } from "@/types";
import { editionLabel } from "@/lib/format";
import { editions } from "./editions";

/** Frise chronologique dérivée des éditions (une seule source de vérité). */
export const timeline: TimelineEntry[] = editions.map((edition) => ({
  id: `timeline-${edition.year}`,
  year: edition.year,
  title: editionLabel(edition.number),
  subtitle: edition.theme,
  description: edition.summary,
  href: `/editions/${edition.slug}`,
  accent: edition.identity.theme.accent,
  status: edition.themeStatus,
}));
