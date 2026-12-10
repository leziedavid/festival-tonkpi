import type { Artisan, Exhibition, Village } from "@/types";
import { photoAt } from "./photos.ts";

/**
 * Expositions, artisans et villages thématiques.
 * Les catégories proviennent des activités confirmées de la 1re édition (2017).
 * Titres d'œuvres, commissaires et exposants restent à documenter.
 */
export const exhibitions: Exhibition[] = [
  {
    id: "expo-photographie",
    title: "Expositions photographiques",
    category: "photographie",
    description: ["Regards de photographes sur le Tonkpi, ses paysages, ses habitants et ses traditions."],
    editionYears: [2017],
    status: "verified",
  },
  {
    id: "expo-sculpture",
    title: "Sculpture",
    category: "sculpture",
    description: ["La sculpture, art majeur du pays Dan, présentée par des artistes de la région."],
    editionYears: [2017],
    status: "verified",
  },
  {
    id: "expo-peinture",
    title: "Peinture",
    category: "peinture",
    description: ["Des peintres contemporains inspirés par la culture et les paysages du Tonkpi."],
    editionYears: [2017],
    status: "verified",
  },
];

export const artisans: Artisan[] = [];

export const villages: Village[] = [
  {
    id: "village-festival",
    name: "Village du festival",
    kind: "festival",
    description: "Le cœur battant du festival : scènes, rencontres et animations.",
    cover: photoAt("2017-chapiteaux", "villages/village-festival.jpg"),
    editionYears: [2017],
    status: "verified",
  },
  {
    id: "marche-artisanal",
    name: "Marché artisanal",
    kind: "artisanal",
    description: "Sculpteurs, tisserands et créateurs y présentent et vendent leurs œuvres.",
    cover: photoAt("2019-stands", "villages/marche-artisanal.jpg"),
    editionYears: [2017],
    status: "verified",
  },
  {
    id: "village-gastronomique",
    name: "Village gastronomique",
    kind: "gastronomique",
    description: "Les saveurs du terroir du Tonkpi, préparées par les cuisinières et cuisiniers de la région.",
    cover: photoAt("2022-plats-dan", "villages/village-gastronomique.jpg"),
    editionYears: [2017],
    status: "verified",
  },
];
