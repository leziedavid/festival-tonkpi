import type { NavGroup, NavItem } from "@/types";

/** Menu principal, dans l'ordre d'affichage. */
export const mainNavigation: NavItem[] = [
  { label: "Accueil", href: "/", icon: "solar:home-2-linear" },
  { label: "Édition 2026", href: "/editions/2026", icon: "solar:star-shine-linear", primary: true },
  { label: "Les Éditions", href: "/editions", icon: "solar:history-linear", primary: true },
  { label: "Programme", href: "/programme", icon: "solar:calendar-linear", primary: true },
  { label: "Business Forum", href: "/business-forum", icon: "solar:case-round-linear", primary: true },
  { label: "Expositions", href: "/expositions", icon: "solar:gallery-wide-linear" },
  { label: "Participer", href: "/participer", icon: "solar:ticket-linear", highlight: true },
  { label: "Infos & Presse", href: "/presse", icon: "solar:document-text-linear" },
  { label: "Galerie", href: "/galerie", icon: "solar:camera-linear", primary: true },
  { label: "Culture Dan", href: "/culture-dan", icon: "solar:mask-happly-linear", primary: true },
  { label: "Le Festival", href: "/le-festival", icon: "solar:crown-linear" },
  { label: "Contact", href: "/contact", icon: "solar:letter-linear" },
];

/** Colonnes de liens du pied de page. */
export const footerNavigation: NavGroup[] = [
  {
    title: "Le Festival",
    items: [
      { label: "Le Festival", href: "/le-festival" },
      { label: "Les Éditions", href: "/editions" },
      { label: "Culture Dan", href: "/culture-dan" },
      { label: "Galerie", href: "/galerie" },
    ],
  },
  {
    title: "Édition 2026",
    items: [
      { label: "Programme", href: "/programme" },
      { label: "Business Forum", href: "/business-forum" },
      { label: "Expositions", href: "/expositions" },
      { label: "Participer", href: "/participer" },
    ],
  },
  {
    title: "Informations",
    items: [
      { label: "Infos & Presse", href: "/presse" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
