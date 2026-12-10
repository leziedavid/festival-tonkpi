import type { Statistic } from "@/types";
import { editions } from "./editions";

/**
 * Chiffres clés du festival.
 * `value: null` : chiffre non encore communiqué ; le composant affiche « À documenter ».
 */
export const festivalStatistics: Statistic[] = [
  {
    id: "editions",
    label: "Éditions",
    value: editions.length,
    icon: "solar:calendar-mark-linear",
    description: "Depuis la première édition de 2017.",
    status: "verified",
  },
  {
    id: "first-year",
    label: "Année de création",
    value: Math.min(...editions.map((edition) => edition.year)),
    icon: "solar:flag-linear",
    format: "year",
    status: "verified",
  },
  {
    id: "departments",
    label: "Départements du Tonkpi",
    value: 5,
    icon: "solar:map-point-wave-linear",
    description: "Man, Biankouma, Danané, Sipilou et Zouan-Hounien.",
    status: "verified",
  },
  {
    id: "visitors",
    label: "Visiteurs",
    value: null,
    suffix: "+",
    icon: "solar:users-group-rounded-linear",
    status: "to-document",
  },
  {
    id: "artists",
    label: "Artistes et troupes",
    value: null,
    suffix: "+",
    icon: "solar:music-note-2-linear",
    status: "to-document",
  },
  {
    id: "artisans",
    label: "Artisans exposants",
    value: null,
    suffix: "+",
    icon: "solar:shop-2-linear",
    status: "to-document",
  },
];
