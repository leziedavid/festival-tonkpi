import type { ContactSubject, ParticipationOption } from "@/types";

/** Objets du formulaire de contact, présélectionnables via /contact?objet=<key>. */
export const contactSubjects: ContactSubject[] = [
  { key: "information", label: "Information générale" },
  { key: "presse", label: "Presse et accréditation" },
  { key: "partenariat", label: "Partenariat et sponsoring" },
  { key: "exposant", label: "Exposant ou artisan" },
  { key: "archives", label: "Archives et contributions" },
  { key: "benevole", label: "Bénévolat" },
  { key: "autre", label: "Autre" },
];

/** Raccourcis vers les pages dédiées, pour orienter les demandes les plus fréquentes. */
export const contactShortcuts: ParticipationOption[] = [
  {
    id: "raccourci-presse",
    title: "Journalistes",
    icon: "solar:microphone-3-linear",
    description: "Actualités, revue de presse et accréditation.",
    cta: { label: "Infos & Presse", href: "/presse" },
  },
  {
    id: "raccourci-participer",
    title: "Exposants et partenaires",
    icon: "solar:hand-shake-linear",
    description: "Toutes les façons de prendre part au festival.",
    cta: { label: "Participer", href: "/participer" },
  },
  {
    id: "raccourci-programme",
    title: "Visiteurs",
    icon: "solar:ticket-linear",
    description: "Le programme de l'édition en cours.",
    cta: { label: "Voir le programme", href: "/programme" },
  },
];
