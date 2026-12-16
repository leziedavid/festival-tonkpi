import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { BusinessForum as BusinessForumData, InvestmentSector, SectionTone } from "@/types";

export interface BusinessForumProps {
  forum?: BusinessForumData;
  sectors: InvestmentSector[];
  title?: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Présentation du Business Forum : texte, rencontres et secteurs d'investissement. */
export function BusinessForum({
  forum,
  sectors,
  title,
  eyebrow = "Business Forum",
  description,
  action,
  tone = "indigo",
  hidden,
  id = "business-forum",
}: BusinessForumProps) {
  return (
    <Section tone={tone} motif="tissage" hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id={`${id}-title`}
            eyebrow={eyebrow}
            title={title ?? forum?.title ?? "Investir dans le Tonkpi"}
            description={description}
            className="mb-6 md:mb-8"
          />
          {forum && (
            <div className="space-y-4 text-muted-foreground">
              {forum.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="text-sm text-gold">Édition {forum.editionYear}</p>
            </div>
          )}
          {forum && forum.meetings.length > 0 && (
            <ul className="mt-8 space-y-3">
              {forum.meetings.map((meeting) => (
                <li key={meeting.id} className="flex gap-3 rounded-xl border border-border p-4">
                  <Icon icon="solar:users-group-two-rounded-linear" aria-hidden className="mt-0.5 size-5 text-gold" />
                  <span>
                    <span className="block font-semibold">{meeting.title}</span>
                    {meeting.description && <span className="text-sm text-muted-foreground">{meeting.description}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {action && <div className="mt-8">{action}</div>}
        </div>
        {sectors.length > 0 && (
          <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {sectors.map((sector) => (
              <RevealItem as="li" key={sector.id} className="rounded-2xl border border-border bg-card p-6">
                <Icon icon={sector.icon} aria-hidden className="size-8 text-gold" />
                <h3 className="mt-4 font-display text-[1.75rem] leading-none">{sector.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{sector.description}</p>
                <StatusBadge status={sector.status} className="mt-3" />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </Section>
  );
}
