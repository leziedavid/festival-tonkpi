import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { ParticipationStep, SectionTone } from "@/types";

export interface ParticipationStepsProps {
  steps: ParticipationStep[];
  title?: string;
  eyebrow?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Démarche en étapes numérotées. */
export function ParticipationSteps({ steps, title = "Comment ça marche", eyebrow = "Démarche", tone = "dark", hidden, id = "demarche" }: ParticipationStepsProps) {
  if (steps.length === 0) return null;
  return (
    <Section tone={tone} motif="points" hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} align="center" />
      <RevealGroup as="ol" className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <RevealItem as="li" key={step.title} className="relative text-center">
            {index < steps.length - 1 && (
              <span aria-hidden className="absolute top-8 left-[calc(50%+3rem)] hidden h-px w-[calc(100%-6rem)] bg-gradient-to-r from-gold/60 to-transparent md:block" />
            )}
            <span className="mx-auto flex size-16 items-center justify-center rounded-none border border-gold/50 font-display text-2xl text-gold">
              {index + 1}
            </span>
            <h3 className="mt-5 font-display text-[1.75rem] leading-none">{step.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
