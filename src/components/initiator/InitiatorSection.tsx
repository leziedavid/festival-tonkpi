import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { MotifDivider } from "@/components/common/Motif";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Initiator, Link, SectionTone } from "@/types";

export interface InitiatorSectionProps {
  initiator: Initiator;
  eyebrow?: string;
  title: string;
  link?: Link;
  /** Affiche la biographie complète et les jalons (page Le Festival). */
  detailed?: boolean;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/**
 * Présentation de l'initiateur : portrait, rôle, vision et, si elle est sourcée, citation.
 * Aucune citation n'est affichée sans source (voir data/initiator.ts).
 */
export function InitiatorSection({ initiator, eyebrow, title, link, detailed = false, tone = "sand", hidden, id = "initiateur" }: InitiatorSectionProps) {
  return (
    <Section tone={tone} spacing="lg" hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal preset="fadeIn" className="relative lg:sticky lg:top-28">
          <MediaImage
            image={initiator.photo}
            ratio="4/5"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="rounded-[1.75rem] shadow-lift"
            fallback={{ motif: "losanges", from: "#4a3a2e", to: "#1b120c" }}
          />
          <span aria-hidden className="absolute -top-4 -left-4 -z-10 size-32 rounded-[1.75rem] border border-ocre-400/50" />
        </Reveal>

        <div>
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} className="mb-6 md:mb-8" />
          <Reveal>
            {initiator.honorific && <p className="text-sm font-semibold tracking-wide text-gold">{initiator.honorific}</p>}
            <p className="mt-1 font-display text-display-md">{initiator.name}</p>
            {initiator.currentTitle && <p className="mt-1 text-muted-foreground">{initiator.currentTitle}</p>}
          </Reveal>

          {initiator.quote && (
            <Reveal>
              <figure className="mt-8 border-l-2 border-ocre-400 pl-6">
                <blockquote className="font-display text-2xl leading-snug italic">«&nbsp;{initiator.quote.text}&nbsp;»</blockquote>
                <figcaption className="mt-3 text-sm text-muted-foreground">{initiator.quote.source.label}</figcaption>
              </figure>
            </Reveal>
          )}

          <Reveal className="mt-8 space-y-4 text-lead text-muted-foreground">
            {(detailed ? [...initiator.biography, ...initiator.roleInFestival] : initiator.roleInFestival).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <MotifDivider className="my-10" />

          <Reveal>
            <h3 className="eyebrow">La vision</h3>
            <ul className="mt-5 space-y-4">
              {initiator.vision.map((item) => (
                <li key={item} className="flex gap-3">
                  <Icon icon="solar:star-shine-linear" aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {detailed && initiator.milestones.length > 0 && (
            <Reveal className="mt-10">
              <h3 className="eyebrow">Jalons</h3>
              <ol className="mt-5 space-y-4 border-l border-border pl-6">
                {initiator.milestones.map((milestone) => (
                  <li key={milestone.title}>
                    <p className="font-display text-lg text-gold">{milestone.period}</p>
                    <p className="font-semibold">{milestone.title}</p>
                    {milestone.description && <p className="text-sm text-muted-foreground">{milestone.description}</p>}
                  </li>
                ))}
              </ol>
            </Reveal>
          )}

          {link && (
            <Button asChild variant="outline" size="lg" className="mt-10">
              <AppLink href={link.href}>
                {link.label}
                <Icon icon="solar:arrow-right-linear" aria-hidden />
              </AppLink>
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
