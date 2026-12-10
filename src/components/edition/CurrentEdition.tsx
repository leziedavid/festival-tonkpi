import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import { EditionThemeScope } from "@/components/common/EditionThemeScope";
import { FlagStripe, MotifPattern } from "@/components/common/Motif";
import { Reveal } from "@/components/common/Reveal";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { editionLabel, formatDateRange } from "@/lib/format";
import type { Edition, Link } from "@/types";
import { OrdinalText } from "@/components/common/OrdinalText";

export interface CurrentEditionProps {
  edition: Pick<Edition, "number" | "year" | "theme" | "themeStatus" | "summary" | "identity" | "dates" | "location" | "programme">;
  eyebrow?: string;
  primaryLink: Link;
  secondaryLink?: Link;
  /** Nombre de journées annoncées, si le programme n'est pas encore détaillé. */
  dayCount?: number;
  hidden?: boolean;
}

/** Mise en avant de l'édition en cours, aux couleurs de son identité. */
export function CurrentEdition({ edition, eyebrow = "Édition en cours", primaryLink, secondaryLink, dayCount, hidden }: CurrentEditionProps) {
  if (hidden) return null;
  const { identity } = edition;
  return (
    <EditionThemeScope theme={identity.theme}>
      <section id="edition-en-cours" aria-labelledby="edition-en-cours-title" className="py-16 md:py-24">
        <Container>
          <Reveal preset="scaleIn" className="tone-edition relative isolate overflow-hidden rounded-[2rem] bg-background text-foreground">
            <MotifPattern variant={identity.theme.motif} fade="radial" color={identity.theme.accent} className="-z-10 opacity-[0.09]" />
            <div className="grid gap-10 p-8 md:p-14 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16 lg:p-20">
              <p aria-hidden className="font-display text-[clamp(5rem,16vw,11rem)] leading-[0.85] font-medium text-edition-accent">
                {edition.year}
              </p>
              <div>
                <FlagStripe className="mb-4" />
                <div className="flex flex-wrap items-center gap-2">
                  <p className="eyebrow">{eyebrow}</p>
                  <Badge variant="edition"><OrdinalText text={editionLabel(edition.number)} /></Badge>
                </div>
                <h2 id="edition-en-cours-title" className="mt-4 text-display-lg font-medium">
                  <span className="sr-only">Édition {edition.year} : </span>
                  {edition.theme ?? `Festival ${edition.year}`}
                </h2>
                <StatusBadge status={edition.themeStatus} label="Thème à documenter" className="mt-3" />
                <p className="mt-5 max-w-2xl text-lead text-muted-foreground">{edition.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <Icon icon="solar:calendar-linear" aria-hidden className="size-4.5 text-edition-accent" />
                    {edition.dates ? formatDateRange(edition.dates.start, edition.dates.end) : "Dates à annoncer"}
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon icon="solar:map-point-linear" aria-hidden className="size-4.5 text-edition-accent" />
                    {edition.location}
                  </li>
                  {(dayCount ?? edition.programme.length) > 0 && (
                    <li className="flex items-center gap-2">
                      <Icon icon="solar:confetti-linear" aria-hidden className="size-4.5 text-edition-accent" />
                      {dayCount ?? edition.programme.length} jours de festivités
                    </li>
                  )}
                </ul>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <AppLink href={primaryLink.href}>
                      {primaryLink.label}
                      <Icon icon="solar:arrow-right-linear" aria-hidden />
                    </AppLink>
                  </Button>
                  {secondaryLink && (
                    <Button asChild variant="outline" size="lg">
                      <AppLink href={secondaryLink.href}>{secondaryLink.label}</AppLink>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </EditionThemeScope>
  );
}
