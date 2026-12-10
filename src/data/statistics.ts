import type { Statistic } from "@/types";
import { editions } from "./editions";
import { pressArticles } from "./press";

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

/** Chiffres relayés par la presse (page /presse) : chaque valeur cite son article. */
export const pressStatistics: Statistic[] = [
  {
    id: "press-festivaliers-2019",
    label: "Festivaliers en 2019",
    value: 300000,
    icon: "solar:users-group-rounded-linear",
    description: "Bilan de la 3e édition publié par Abidjan.net.",
    status: "verified",
  },
  {
    id: "press-visiteurs-2018",
    label: "Visiteurs en 2018",
    value: 150000,
    prefix: "+",
    icon: "solar:user-hands-linear",
    description: "Selon les organisateurs, cités par Fraternité Matin.",
    status: "verified",
  },
  {
    id: "press-fonds-jeunes",
    label: "Fonds annuel pour les jeunes",
    value: 100,
    suffix: " M FCFA",
    icon: "solar:hand-money-linear",
    description: "Annoncé à l'ouverture de la 7e édition (Man-info, 2024).",
    status: "verified",
  },
  {
    id: "press-articles",
    label: "Articles référencés",
    value: pressArticles.length,
    icon: "solar:document-text-linear",
    description: "Revue de presse de 2017 à 2026, liens vers les articles d'origine.",
    status: "verified",
  },
];
