import type { ReactNode } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { SectionTone, Speaker } from "@/types";
import { SpeakerCard } from "./SpeakerCard";

export interface GuestGridProps {
  speakers: Speaker[];
  title?: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  tone?: SectionTone;
  /** Message si la liste est vide ; `false` masque la section. */
  emptyMessage?: string | false;
  hidden?: boolean;
  id?: string;
}

/** Grille d'invités, d'artistes ou d'intervenants. */
export function GuestGrid({
  speakers,
  title = "Les invités",
  eyebrow = "Ils font le festival",
  description,
  action,
  tone = "light",
  emptyMessage = "La liste des invités sera publiée prochainement.",
  hidden,
  id = "invites",
}: GuestGridProps) {
  if (speakers.length === 0 && emptyMessage === false) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} action={action} />
      {speakers.length > 0 ? (
        <RevealGroup as="ul" className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {speakers.map((speaker) => (
            <RevealItem as="li" key={speaker.id}>
              <SpeakerCard speaker={speaker} />
            </RevealItem>
          ))}
        </RevealGroup>
      ) : (
        <EmptyState icon="solar:users-group-rounded-linear" title="Invités à venir" description={emptyMessage || undefined} />
      )}
    </Section>
  );
}
