import Link from "next/link";
import type { Route } from "next";
import type { ComponentProps } from "react";

interface AppLinkProps extends Omit<ComponentProps<"a">, "href"> {
  /** Chemin interne (« /editions/2017 ») ou URL externe. */
  href: string;
  /** Force l'ouverture dans un nouvel onglet (automatique pour les URL externes). */
  external?: boolean;
}

/**
 * Lien unique du site : next/link pour les routes internes (préchargement),
 * <a target="_blank" rel="noopener noreferrer"> pour les liens externes.
 * Accepte les chemins venant des données (chaînes) malgré `typedRoutes`.
 */
export function AppLink({ href, external, children, ...props }: AppLinkProps) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
        {children}
        {newTab && <span className="sr-only"> (nouvel onglet)</span>}
      </a>
    );
  }
  return (
    <Link href={href as Route} {...props}>
      {children}
    </Link>
  );
}
