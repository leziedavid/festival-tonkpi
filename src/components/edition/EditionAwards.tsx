import { Icon } from "@iconify/react";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Award, SectionTone } from "@/types";

export interface EditionAwardsProps {
  awards: Award[];
  title?: string;
  eyebrow?: string;
  tone?: SectionTone;
  hidden?: boolean;
}

/** Palmarès d'une édition ; masqué sans distinction documentée. */
export function EditionAwards({ awards, title = "Palmarès", eyebrow = "Distinctions", tone = "sand", hidden }: EditionAwardsProps) {
  if (awards.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id="palmares" aria-labelledby="palmares-title">
      <SectionHeading id="palmares-title" eyebrow={eyebrow} title={title} />
      <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((award) => (
          <RevealItem as="li" key={award.id} className="rounded-2xl bg-card p-6 shadow-soft">
            <Icon icon="solar:cup-star-linear" aria-hidden className="size-8 text-gold" />
            {award.category && <p className="eyebrow mt-4">{award.category}</p>}
            <h3 className="mt-2 font-display text-[1.75rem] leading-none">{award.title}</h3>
            <p className="mt-1 font-semibold text-primary">{award.laureate}</p>
            {award.description && <p className="mt-3 text-sm text-muted-foreground">{award.description}</p>}
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
