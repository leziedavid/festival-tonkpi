import type { EntityId } from "./common";

export type SessionCategory =
  | "ceremonie"
  | "conference"
  | "spectacle"
  | "concert"
  | "masques"
  | "exposition"
  | "business"
  | "sport"
  | "visite"
  | "jeunesse"
  | "gastronomie"
  | "autre";

/** Un temps du programme. */
export interface ProgrammeSession {
  id: EntityId;
  title: string;
  category: SessionCategory;
  /** Heures locales « HH:mm ». */
  startTime?: string;
  endTime?: string;
  venue?: string;
  description?: string;
  speakerIds?: EntityId[];
  highlight?: boolean;
}

/** Une journée du festival. */
export interface ProgrammeDay {
  id: EntityId;
  /** Jour 1, Jour 2... */
  dayNumber: number;
  /** Date ISO, si connue. */
  date?: string;
  title?: string;
  sessions: ProgrammeSession[];
}

/** Famille d'activités (« les grands rendez-vous »), illustrée par des activités réellement programmées. */
export interface ProgrammeFormat {
  id: EntityId;
  title: string;
  /** Nom d'icône Solar. */
  icon: string;
  activities: string[];
}
