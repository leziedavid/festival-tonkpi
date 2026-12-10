import type { VerificationStatus } from "./common";

/** Chiffre clé (compteurs animés). Une valeur inconnue reste `null`. */
export interface Statistic {
  id: string;
  label: string;
  value: number | null;
  prefix?: string;
  suffix?: string;
  /** « year » : affiché sans séparateur de milliers (2017). */
  format?: "number" | "year";
  /** Nom d'icône Solar. */
  icon?: string;
  description?: string;
  status: VerificationStatus;
}
