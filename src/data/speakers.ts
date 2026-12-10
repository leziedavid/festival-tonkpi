import type { Speaker } from "@/types";

/**
 * Invités, intervenants et artistes, toutes éditions confondues.
 * Seul l'initiateur est confirmé à ce jour ; les autres fiches seront ajoutées
 * à partir des programmes officiels et des articles de presse (étape 7).
 */
export const speakers: Speaker[] = [
  {
    id: "albert-toikeusse-mabri",
    name: "Albert Toikeusse Mabri",
    role: "initiateur",
    title: "Initiateur du festival",
    editionYears: [2017],
    status: "verified",
  },
];
