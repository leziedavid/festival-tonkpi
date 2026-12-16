import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";
import type { ProgrammeFormat, SectionTone, Source } from "@/types";

export interface ProgrammeFormatsProps {
  formats: ProgrammeFormat[];
  source?: Source;
  title?: string;
  eyebrow?: string;
  description?: ReactNode;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Familles d'activités du festival, chacune illustrée par ses rendez-vous. */
export function ProgrammeFormats({
  formats,
  source,
  title = "Les grands rendez-vous",
  eyebrow = "Au programme",
  description,
  tone = "dark",
  hidden,
  id = "rendez-vous",
}: ProgrammeFormatsProps) {
  if (formats.length === 0) return null;
  const maxActivities = Math.max(...formats.map((format) => format.activities.length));
  const featuredId = formats.find((format) => format.activities.length === maxActivities)?.id;
  return (
    <Section tone={tone} hidden={hidden} id={id} motif="losanges" aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
      <RevealGroup as="ul" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {formats.map((format) => (
          <RevealItem
            as="li"
            key={format.id}
            // La première famille la plus fournie occupe deux colonnes sur desktop (grille 1 + 2, puis 3).
            className={cn(
              "rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm md:p-7",
              format.id === featuredId && "lg:col-span-2",
            )}
          >
            <span className="flex size-12 items-center justify-center rounded-none bg-gold/15 text-gold">
              <Icon icon={format.icon} aria-hidden className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-3xl leading-none">{format.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {format.activities.map((activity) => (
                <li key={activity} className="rounded-none border border-border px-3.5 py-1.5 text-sm text-foreground/85">
                  {activity}
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>
      {source && (
        <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Icon icon="solar:document-text-linear" aria-hidden className="size-4 text-gold" />
          Source : {source.label}
        </p>
      )}
    </Section>
  );
}
