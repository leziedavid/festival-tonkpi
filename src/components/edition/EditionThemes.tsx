import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { OrdinalText } from "@/components/common/OrdinalText";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { editionLabel } from "@/lib/format";
import type { EditionSummary, SectionTone } from "@/types";

export interface EditionThemesProps {
  editions: EditionSummary[];
  title?: string;
  eyebrow?: string;
  description?: string;
  basePath?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Liste compacte « une édition, un thème », chaque ligne à la couleur de son édition. */
export function EditionThemes({
  editions,
  title = "Une édition, un thème",
  eyebrow = "Le fil rouge",
  description,
  basePath = "/editions",
  tone = "white",
  hidden,
  id = "themes",
}: EditionThemesProps) {
  if (editions.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
      <RevealGroup as="ol" className="divide-y divide-border border-y border-border">
        {editions.map((edition) => (
          <RevealItem as="li" key={edition.id}>
            <AppLink
              href={`${basePath}/${edition.slug}`}
              className="group grid grid-cols-[6rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[7rem_9rem_1fr_auto] md:gap-6"
            >
              <span className="flex items-center gap-3 font-display text-2xl md:text-3xl">
                <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: edition.identity.theme.primary }} />
                {edition.year}
              </span>
              <span className="hidden text-sm text-muted-foreground md:block">
                <OrdinalText text={editionLabel(edition.number)} />
              </span>
              <span className={edition.theme ? "font-display text-lg md:text-xl" : "text-muted-foreground italic"}>
                {edition.theme ? `« ${edition.theme} »` : "Thème à documenter"}
              </span>
              <Icon icon="solar:arrow-right-linear" aria-hidden className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </AppLink>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
