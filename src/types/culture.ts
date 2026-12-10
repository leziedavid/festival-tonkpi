import type { EntityId, ImageAsset, RichText, Source, VerificationStatus } from "./common";

/** Rubriques de la page Culture Dan. */
export type CultureTopicKey =
  | "histoire"
  | "traditions"
  | "masques"
  | "danse"
  | "musique"
  | "villages"
  | "gastronomie"
  | "vetements"
  | "croyances"
  | "fetes"
  | "montagnes"
  | "foret"
  | "sites";

export interface CultureTopic {
  key: CultureTopicKey;
  title: string;
  /** Icône Solar. */
  icon: string;
  intro: string;
  body: RichText;
  images: ImageAsset[];
  highlights?: string[];
  sources: Source[];
  status: VerificationStatus;
}

export interface TouristSite {
  id: EntityId;
  name: string;
  locality: string;
  kind: "montagne" | "cascade" | "foret" | "pont" | "village" | "autre";
  description: string;
  image?: ImageAsset;
  status: VerificationStatus;
}

/** Présentation de la région du Tonkpi. */
export interface Region {
  name: string;
  capital: string;
  country: string;
  departments: string[];
  intro: RichText;
  status: VerificationStatus;
}

/** Chapitre de la page Culture Dan, regroupant plusieurs rubriques. */
export interface CultureChapter {
  id: string;
  title: string;
  intro: string;
  /** Icône Solar. */
  icon: string;
  topicKeys: CultureTopicKey[];
}
