import type { CSSProperties } from "react";
import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import type { EditionSummary } from "@/types";
import { cn } from "@/lib/utils";

interface EditionPagerProps {
  previous?: EditionSummary;
  next?: EditionSummary;
  basePath?: string;
}

/** Navigation entre éditions : parcourir l'histoire du festival année après année. */
export function EditionPager({ previous, next, basePath = "/editions" }: EditionPagerProps) {
  if (!previous && !next) return null;
  const item = (edition: EditionSummary, direction: "prev" | "next") => (
    <AppLink
      href={`${basePath}/${edition.slug}`}
      className={cn("group flex flex-1 flex-col gap-1 rounded-2xl border border-border p-6 transition-colors hover:border-foreground/30", direction === "next" && "items-end text-right")}
    >
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        {direction === "prev" && <Icon icon="solar:arrow-left-linear" aria-hidden className="transition-transform group-hover:-translate-x-1" />}
        {direction === "prev" ? "Édition précédente" : "Édition suivante"}
        {direction === "next" && <Icon icon="solar:arrow-right-linear" aria-hidden className="transition-transform group-hover:translate-x-1" />}
      </span>
      {/* Couleur principale en clair, accent lumineux en sombre (contraste). */}
      <span
        className="font-display text-display-sm text-[var(--pager-light)] dark:text-[var(--pager-dark)]"
        style={{ "--pager-light": edition.identity.theme.primary, "--pager-dark": edition.identity.theme.accent } as CSSProperties}
      >
        {edition.year}
      </span>
      <span className="line-clamp-1 text-sm">{edition.theme ?? "Thème à documenter"}</span>
    </AppLink>
  );
  return (
    <nav aria-label="Autres éditions" className="py-12">
      <Container className="flex flex-col gap-4 sm:flex-row">
        {previous ? item(previous, "prev") : <span className="hidden flex-1 sm:block" />}
        {next ? item(next, "next") : <span className="hidden flex-1 sm:block" />}
      </Container>
    </nav>
  );
}
