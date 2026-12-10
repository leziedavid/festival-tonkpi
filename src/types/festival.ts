import type { ImageAsset, RichText, SocialLink, VerificationStatus } from "./common";

export interface ContactChannel {
  kind: "email" | "phone" | "whatsapp" | "address";
  label: string;
  value: string;
  href?: string;
}

/** Fiche d'identité du festival. */
export interface FestivalInfo {
  name: string;
  shortName: string;
  tagline: string;
  /** Année de création. */
  foundedYear: number;
  location: { city: string; region: string; country: string };
  /** Signification du nom « Nihidaley », si confirmée. */
  nameMeaning?: string;
  nameMeaningStatus: VerificationStatus;
  mission: RichText;
  values: { title: string; description: string; icon: string }[];
  /** Année de l'édition mise en avant (Accueil, menu). */
  currentEditionYear: number;
  heroImage?: ImageAsset;
  /** Images qui se succèdent en fondu dans la bannière d'accueil (la première sert aussi d'image fixe). */
  heroImages?: ImageAsset[];
  /** Diptyque de présentation (accueil et page Le Festival). */
  introImages?: [ImageAsset, ImageAsset];
  heroVideo?: { src: string; poster?: ImageAsset };
  contacts: ContactChannel[];
  socials: SocialLink[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "pratique" | "festival" | "participation" | "presse";
  status: VerificationStatus;
}

/** Façon de participer (visiteur, exposant, bénévole, partenaire...). */
export interface ParticipationOption {
  id: string;
  title: string;
  icon: string;
  description: string;
  cta?: { label: string; href: string };
}

/** Étape de la démarche de participation. */
export interface ParticipationStep {
  title: string;
  description: string;
}

/** Objet proposé dans le formulaire de contact ; `key` sert dans l'URL (/contact?objet=presse). */
export interface ContactSubject {
  key: string;
  label: string;
}
