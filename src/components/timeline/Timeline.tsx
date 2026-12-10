import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { SectionTone, TimelineEntry } from "@/types";
import { cn } from "@/lib/utils";
import { OrdinalText } from "@/components/common/OrdinalText";

export interface TimelineProps {
  entries: TimelineEntry[];
  title?: string;
  eyebrow?: string;
  description?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
  /** Niveau du titre de section (h1 sur la page /editions). */
  headingAs?: "h1" | "h2";
}

/**
 * Frise chronologique verticale : alternée sur grand écran, alignée à gauche sur mobile.
 * Chaque jalon prend la couleur d'accent de son édition.
 */
export function Timeline({
  entries,
  title = "Neuf éditions, une histoire",
  eyebrow = "Chronologie",
  description,
  tone = "light",
  hidden,
  id = "timeline",
  headingAs = "h2",
}: TimelineProps) {
  if (entries.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} as={headingAs} eyebrow={eyebrow} title={title} description={description} align="center" />
      {/* Le filet central est un pseudo-élément : un enfant supplémentaire fausserait l'alternance odd/even. */}
      <RevealGroup
        as="ol"
        interval={0.06}
        className="relative mx-auto max-w-5xl before:absolute before:top-2 before:bottom-2 before:left-[0.6875rem] before:w-px before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent md:before:left-1/2"
      >
        {entries.map((entry, index) => {
          const right = index % 2 === 1;
          return (
            <RevealItem as="li" key={entry.id} className="relative pb-12 pl-10 last:pb-0 md:w-1/2 md:pl-0 md:odd:pr-14 md:even:ml-auto md:even:pl-14">
              <span
                aria-hidden
                className={cn(
                  "absolute top-1.5 left-0 flex size-[1.4rem] items-center justify-center rounded-full border-2 border-background shadow-soft",
                  right ? "md:-left-[0.7rem]" : "md:right-[-0.7rem] md:left-auto",
                )}
                style={{ background: entry.accent ?? "var(--color-ocre-400)" }}
              />
              <article className={cn("group", !right && "md:text-right")}>
                <p className="font-display text-display-lg leading-none" style={{ color: "var(--gold)" }}>
                  {entry.year}
                </p>
                <h3 className="mt-3 text-display-sm">
                  {entry.href ? (
                    <AppLink href={entry.href} className="after:absolute after:inset-0 hover:text-primary">
                      <OrdinalText text={entry.title} />
                    </AppLink>
                  ) : (
                    entry.title
                  )}
                </h3>
                {entry.subtitle ? (
                  <p className="mt-1.5 font-medium text-foreground/80">« {entry.subtitle} »</p>
                ) : (
                  <StatusBadge status={entry.status} label="Thème à documenter" className="mt-2" />
                )}
                {entry.description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>}
                {entry.href && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Découvrir l&apos;édition
                    <Icon icon="solar:arrow-right-linear" aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </article>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
