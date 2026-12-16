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
            <MediaImage image={images[0]} ratio="3/4" className="col-span-3" sizes="(min-width: 1024px) 30vw, 60vw" fallback={{ motif: "losanges" }} />
            <MediaImage image={images[1]} ratio="3/4" className="col-span-2 mt-16" sizes="(min-width: 1024px) 20vw, 40vw" fallback={{ motif: "montagnes", from: "#00633c", to: "#04331f" }} />
          </div>
          <div className="tf-panel absolute -bottom-6 left-6 bg-brand px-6 py-4 text-white">
            <p className="font-mono text-[10px] tracking-[0.14em] text-laterite-400 uppercase">Depuis</p>
            <p className="font-display text-5xl leading-none">{foundedYear}</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading id="festival-title" eyebrow={eyebrow} title={title} className="mb-6 md:mb-8" />
          <Reveal className="space-y-4 text-lead text-muted-foreground">
            {mission.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <RevealGroup as="ul" className="mt-10 grid border-t border-l border-border sm:grid-cols-2">
            {values.map((value, index) => (
              <RevealItem
                as="li"
                key={value.title}
                className="group relative flex flex-col gap-3 overflow-hidden border-r border-b border-border p-6 transition-colors duration-500 hover:bg-[var(--color-sable)] dark:hover:bg-white/5"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-laterite-400 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="flex items-start justify-between">
                  <span aria-hidden className="font-display text-5xl leading-none text-laterite-400/35 transition-colors duration-500 group-hover:text-laterite-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon icon={value.icon} aria-hidden className="size-5 text-muted-foreground" />
                </span>
                <span className="block font-display text-2xl leading-none heading-color uppercase">{value.title}</span>
                <span className="block text-sm leading-relaxed text-muted-foreground">{value.description}</span>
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
