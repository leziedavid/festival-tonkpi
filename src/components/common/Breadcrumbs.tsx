import { Icon } from "@iconify/react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { AppLink } from "./AppLink";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  /** Sans l'accueil, ajouté automatiquement. Le dernier élément est la page courante. */
  items: BreadcrumbItem[];
  className?: string;
}

/** Fil d'Ariane accessible + données structurées BreadcrumbList. */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const all = [{ name: "Accueil", path: "/" }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className={cn("font-mono text-[11px] tracking-[0.1em] uppercase", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
        {all.map((item, index) => {
          const isLast = index === all.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {index > 0 && <Icon icon="solar:alt-arrow-right-linear" aria-hidden className="size-3.5 opacity-60" />}
              {isLast ? (
                <span aria-current="page" className="text-foreground">
                  {item.name}
                </span>
              ) : (
                <AppLink href={item.path} className="transition-colors hover:text-foreground">
                  {item.name}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </nav>
  );
}
