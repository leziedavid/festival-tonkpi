import type { TimelineEntry } from "@/types";
import { editionLabel } from "@/lib/format";
import { editions } from "./editions";

/** Années sans festival, signalées dans la frise (cause non documentée : rien n'est affirmé). */
const timelineGaps: TimelineEntry[] = [
  {
    id: "timeline-2020",
    year: 2020,
    title: "Pas d'édition",
    description: "Le festival ne s'est pas tenu en 2020 : il reprend en 2021 avec sa 4e édition.",
    status: "draft",
  },
];

/** Frise chronologique dérivée des éditions (une seule source de vérité), plus les années sans festival. */
export const timeline: TimelineEntry[] = [
  ...editions.map((edition) => ({
    id: `timeline-${edition.year}`,
    year: edition.year,
    title: editionLabel(edition.number),
    subtitle: edition.theme,
    description: edition.summary,
    href: `/editions/${edition.slug}`,
    accent: edition.identity.theme.accent,
    status: edition.themeStatus,
  })),
  ...timelineGaps,
];
