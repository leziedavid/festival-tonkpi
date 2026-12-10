import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import type { FestivalInfo, ImageAsset, Link, SectionTone } from "@/types";

export interface FestivalIntroProps {
  mission: FestivalInfo["mission"];
  values: FestivalInfo["values"];
  eyebrow?: string;
  title: string;
  link?: Link;
  /** Deux images pour le diptyque ; un visuel de remplacement s'affiche sinon. */
  images?: [ImageAsset?, ImageAsset?];
  /** Petit encart « depuis 2017 ». */
  foundedYear: number;
  tone?: SectionTone;
  hidden?: boolean;
}

/** Présentation du festival : diptyque d'images, mission et valeurs. */
export function FestivalIntro({ mission, values, eyebrow, title, link, images = [], foundedYear, tone = "light", hidden }: FestivalIntroProps) {
  return (
    <Section tone={tone} spacing="lg" hidden={hidden} id="festival" aria-labelledby="festival-title">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal preset="fadeIn" className="relative order-last lg:order-first">
          <div className="grid grid-cols-5 gap-4">
            <MediaImage image={images[0]} ratio="3/4" className="col-span-3 rounded-2xl" sizes="(min-width: 1024px) 30vw, 60vw" fallback={{ motif: "losanges" }} />
            <MediaImage image={images[1]} ratio="3/4" className="col-span-2 mt-16 rounded-2xl" sizes="(min-width: 1024px) 20vw, 40vw" fallback={{ motif: "montagnes", from: "#00633c", to: "#04331f" }} />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-kola-900 px-6 py-4 text-kola-50 shadow-lift">
            <p className="text-xs tracking-[0.25em] text-ocre-300 uppercase">Depuis</p>
            <p className="font-display text-4xl">{foundedYear}</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading id="festival-title" eyebrow={eyebrow} title={title} className="mb-6 md:mb-8" />
          <Reveal className="space-y-4 text-lead text-muted-foreground">
            {mission.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <RevealGroup as="ul" className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {values.map((value) => (
              <RevealItem as="li" key={value.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-gold">
                  <Icon icon={value.icon} aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg">{value.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{value.description}</span>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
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
