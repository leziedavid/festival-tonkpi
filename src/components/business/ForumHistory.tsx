import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { BusinessForum, SectionTone } from "@/types";

export interface ForumHistoryProps {
  forums: BusinessForum[];
  /** Année du prochain forum, affichée « à venir » si elle n'est pas encore documentée. */
  upcomingYear?: number;
  title?: string;
  eyebrow?: string;
  /** Lien vers la fiche d'édition : `${editionBasePath}/${année}`. */
  editionBasePath?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Historique du forum, année par année, avec le prochain rendez-vous. */
export function ForumHistory({
  forums,
  upcomingYear,
  title = "Le forum, édition après édition",
  eyebrow = "Historique",
  editionBasePath = "/editions",
  tone = "sand",
  hidden,
  id = "historique",
}: ForumHistoryProps) {
  const sorted = [...forums].sort((a, b) => b.editionYear - a.editionYear);
  const showUpcoming = upcomingYear !== undefined && !forums.some((forum) => forum.editionYear === upcomingYear);
  if (sorted.length === 0 && !showUpcoming) return null;

  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
      <RevealGroup as="ol" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {showUpcoming && (
          <RevealItem as="li" className="flex flex-col rounded-2xl border border-dashed border-gold/60 bg-card p-6 md:p-7">
            <p className="font-display text-5xl text-gold">{upcomingYear}</p>
            <h3 className="mt-4 font-display text-[1.75rem] leading-none">Prochain forum</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Icon icon="solar:hourglass-line-linear" aria-hidden className="size-4 text-gold" />
              Thématiques et intervenants à venir
            </p>
          </RevealItem>
        )}
        {sorted.map((forum) => (
          <RevealItem as="li" key={forum.id} className="group relative flex flex-col rounded-2xl bg-card p-6 shadow-soft transition-shadow hover:shadow-lift md:p-7">
            <p className="font-display text-5xl text-primary">{forum.editionYear}</p>
            <h3 className="mt-4 font-display text-[1.75rem] leading-none">
              <AppLink href={`${editionBasePath}/${forum.editionYear}`} className="after:absolute after:inset-0">
                « {forum.title} »
              </AppLink>
            </h3>
            {forum.description[0] && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{forum.description[0]}</p>}
            <span aria-hidden className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
              Voir l&apos;édition {forum.editionYear}
              <Icon icon="solar:arrow-right-linear" className="transition-transform group-hover:translate-x-1" />
            </span>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
