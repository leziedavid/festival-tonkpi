import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { ParticipationOption, SectionTone } from "@/types";

export interface ParticipationOptionsProps {
  options: ParticipationOption[];
  title?: string;
  eyebrow?: string;
  description?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Profils de participation ; chaque carte porte l'ancre de son profil (/participer#exposant). */
export function ParticipationOptions({
  options,
  title = "Choisissez votre façon de participer",
  eyebrow = "Profils",
  description,
  tone = "light",
  hidden,
  id = "profils",
}: ParticipationOptionsProps) {
  if (options.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
      <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => (
          <RevealItem
            as="li"
            key={option.id}
            className="group relative flex scroll-mt-28 flex-col rounded-2xl bg-card p-6 shadow-soft transition-shadow duration-500 hover:shadow-lift md:p-7"
          >
            {/* L'ancre est portée par un élément statique : RevealItem ne transmet pas d'id. */}
            <span id={option.id} aria-hidden className="absolute -top-28" />
            <span className="flex size-12 items-center justify-center rounded-none bg-accent text-gold">
              <Icon icon={option.icon} aria-hidden className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-3xl leading-none">
              {option.cta ? (
                <AppLink href={option.cta.href} className="after:absolute after:inset-0 after:rounded-2xl">
                  {option.title}
                </AppLink>
              ) : (
                option.title
              )}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{option.description}</p>
            {option.cta && (
              <span aria-hidden className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
                {option.cta.label}
                <Icon icon="solar:arrow-right-linear" className="transition-transform group-hover:translate-x-1" />
              </span>
            )}
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
