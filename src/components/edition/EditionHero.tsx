import { Icon } from "@iconify/react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { EditionThemeScope } from "@/components/common/EditionThemeScope";
import { MediaImage } from "@/components/common/MediaImage";
import { FlagStripe, MotifPattern } from "@/components/common/Motif";
import { Mountains } from "@/components/common/Mountains";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { editionLabel, formatDateRange } from "@/lib/format";
import type { EditionSummary } from "@/types";
import { OrdinalText } from "@/components/common/OrdinalText";

interface EditionHeroProps {
  edition: EditionSummary & { location?: string };
  breadcrumbs?: BreadcrumbItem[];
}

/**
 * Grande bannière d'une édition, aux couleurs de son identité visuelle :
 * année monumentale, thème, slogan, dates et lieu.
 */
export function EditionHero({ edition, breadcrumbs }: EditionHeroProps) {
  const { identity } = edition;
  return (
    <EditionThemeScope theme={identity.theme}>
      <header className="tone-edition relative isolate overflow-hidden bg-background pt-32 text-foreground md:pt-40">
        {identity.banner && (
          <>
            <MediaImage image={identity.banner} fill priority quality={90} sizes="100vw" className="-z-20" />
            <div aria-hidden className="scrim-text absolute inset-0 -z-10" />
          </>
        )}
        {!identity.banner && (
          <MotifPattern variant={identity.theme.motif} fade="radial" color={identity.theme.accent} className="-z-10 opacity-[0.08]" />
        )}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-6 bottom-10 -z-10 font-display text-[clamp(8rem,28vw,22rem)] leading-none font-medium text-edition-accent/10 select-none"
        >
          {edition.year}
        </span>

        <Container className="relative pb-24 md:pb-32">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
          <FlagStripe className="mb-5" />
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="edition"><OrdinalText text={editionLabel(edition.number)} /></Badge>
            <StatusBadge status={edition.themeStatus} label="Thème à documenter" />
          </div>
          <h1 className="mt-6 max-w-4xl text-display-xl font-medium">
            <span className="block font-display text-edition-accent">{edition.year}</span>
            <span className="mt-2 block text-display-lg">{edition.theme ?? `Festival Tonkpi Nihidaley ${edition.year}`}</span>
          </h1>
          {identity.slogan && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="font-display text-display-sm text-foreground/85 italic">« {identity.slogan} »</p>
              {/* Un slogan non validé par le comité est signalé comme proposition. */}
              {!identity.sloganIsOfficial && <StatusBadge status="draft" showDraft label="Slogan proposé" />}
            </div>
          )}
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Icon icon="solar:calendar-linear" aria-hidden className="size-4.5 text-edition-accent" />
              {edition.dates ? formatDateRange(edition.dates.start, edition.dates.end) : "Dates à documenter"}
            </li>
            {edition.location && (
              <li className="flex items-center gap-2">
                <Icon icon="solar:map-point-linear" aria-hidden className="size-4.5 text-edition-accent" />
                {edition.location}
              </li>
            )}
            {edition.context && (
              <li className="flex items-center gap-2">
                <Icon icon="solar:info-circle-linear" aria-hidden className="size-4.5 text-edition-accent" />
                {edition.context}
              </li>
            )}
          </ul>
        </Container>
        <Mountains className="absolute inset-x-0 bottom-0 h-16 text-kola-50 md:h-24" />
      </header>
    </EditionThemeScope>
  );
}
