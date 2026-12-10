"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { AppLink } from "@/components/common/AppLink";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  items: NavItem[];
  className?: string;
  linkClassName?: string;
  /** Appelé au clic (fermeture du menu mobile). */
  onNavigate?: () => void;
}

/** Une route est active si elle correspond exactement ou en est un parent (hors accueil). */
export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinksList({ items, className, linkClassName, onNavigate, pathname }: NavLinksProps & { pathname: string | null }) {
  // L'élément le plus précis gagne (« /editions/2026 » plutôt que « /editions »).
  const active = items
    .filter((item) => isActivePath(pathname, item.href))
    .sort((a, b) => b.href.length - a.href.length)[0];

  return (
    <ul className={className}>
      {items.map((item) => {
        const isActive = item === active;
        return (
          <li key={item.href}>
            <AppLink
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              data-active={isActive || undefined}
              className={cn(linkClassName)}
            >
              {item.label}
            </AppLink>
          </li>
        );
      })}
    </ul>
  );
}

function NavLinksWithPath(props: NavLinksProps) {
  return <NavLinksList {...props} pathname={usePathname()} />;
}

/**
 * Liste de liens avec état actif. `usePathname` est isolé dans <Suspense>
 * (exigence de Cache Components) : la liste s'affiche d'abord sans état actif.
 */
export function NavLinks(props: NavLinksProps) {
  return (
    <Suspense fallback={<NavLinksList {...props} pathname={null} />}>
      <NavLinksWithPath {...props} />
    </Suspense>
  );
}
