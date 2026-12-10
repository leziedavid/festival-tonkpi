import { Icon } from "@iconify/react";
import { Section } from "@/components/common/Section";
import type { MotifVariant, SectionTone } from "@/types";

export interface CultureChapterHeaderProps {
  id: string;
  index: number;
  title: string;
  intro: string;
  icon: string;
  motif?: MotifVariant;
  tone?: SectionTone;
}

/** Bandeau d'ouverture d'un chapitre (« I. Un peuple »). */
export function CultureChapterHeader({ id, index, title, intro, icon, motif = "losanges", tone = "dark" }: CultureChapterHeaderProps) {
  return (
    <Section tone={tone} motif={motif} spacing="sm" id={id} className="scroll-mt-20" aria-labelledby={`${id}-title`}>
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
        <span aria-hidden className="font-display text-7xl leading-none text-gold md:text-8xl">
          {String(index).padStart(2, "0")}
        </span>
        <div>
          <p className="eyebrow flex items-center gap-2">
            <Icon icon={icon} aria-hidden className="size-4" />
            Chapitre {index}
          </p>
          <h2 id={`${id}-title`} className="mt-2 text-display-lg font-medium">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">{intro}</p>
        </div>
      </div>
    </Section>
  );
}
