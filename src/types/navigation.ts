/** Entrée du menu principal ou du pied de page. */
export interface NavItem {
  label: string;
  href: string;
  /** Nom d'icône Solar, ex. « solar:calendar-linear ». */
  icon?: string;
  description?: string;
  /** Mise en avant visuelle (ex. bouton « Participer »). */
  highlight?: boolean;
  /** Affiché directement dans la barre de navigation sur grand écran. */
  primary?: boolean;
  children?: NavItem[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}
