import type { ProgrammeDay, SessionCategory } from "@/types";
import { currentProgramme, currentProgrammeYear, sessionCategories } from "@/data/programme";
import { editions } from "@/data/editions";

/** Programme d'une édition (par défaut l'édition en cours). */
export async function getProgramme(year: number = currentProgrammeYear): Promise<ProgrammeDay[]> {
  if (year === currentProgrammeYear) return currentProgramme;
  return editions.find((edition) => edition.year === year)?.programme ?? [];
}

export async function getSessionCategories(): Promise<Record<SessionCategory, { label: string; icon: string }>> {
  return sessionCategories;
}
