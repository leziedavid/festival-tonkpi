import type { ProgrammeDay, SessionCategory } from "@/types";

/**
 * Programme de l'édition en cours (2026).
 * Le programme détaillé (horaires, lieux, intervenants) n'est pas encore publié :
 * la structure des journées est prête à recevoir les sessions officielles.
 * Les programmes des éditions passées vivent dans `editions.ts` (champ `programme`).
 */
export const currentProgrammeYear = 2026;

export const currentProgramme: ProgrammeDay[] = [
  { id: "2026-j1", dayNumber: 1, sessions: [] },
  { id: "2026-j2", dayNumber: 2, sessions: [] },
  { id: "2026-j3", dayNumber: 3, sessions: [] },
  { id: "2026-j4", dayNumber: 4, sessions: [] },
];

/** Libellés et icônes des catégories de sessions. */
export const sessionCategories: Record<SessionCategory, { label: string; icon: string }> = {
  ceremonie: { label: "Cérémonie", icon: "solar:crown-linear" },
  conference: { label: "Conférence", icon: "solar:microphone-3-linear" },
  spectacle: { label: "Spectacle", icon: "solar:star-shine-linear" },
  concert: { label: "Concert", icon: "solar:music-note-2-linear" },
  masques: { label: "Masques", icon: "solar:mask-happly-linear" },
  exposition: { label: "Exposition", icon: "solar:gallery-wide-linear" },
  business: { label: "Business", icon: "solar:case-round-linear" },
  sport: { label: "Sport", icon: "solar:running-round-linear" },
  visite: { label: "Visite", icon: "solar:map-point-wave-linear" },
  jeunesse: { label: "Jeunesse", icon: "solar:balloon-linear" },
  gastronomie: { label: "Gastronomie", icon: "solar:chef-hat-linear" },
  autre: { label: "Autre", icon: "solar:calendar-linear" },
};
