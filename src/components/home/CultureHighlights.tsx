import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import type { CultureTopic, Link, MotifVariant, SectionTone } from "@/types";

export interface CultureHighlightsProps {
  topics: CultureTopic[];
  eyebrow?: string;
  title: string;
  description?: string;
  link?: Link;
  /** Préfixe des ancres : `${basePath}#${key}`. */
  basePath?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

const MOTIFS: MotifVariant[] = ["losanges", "points", "tissage", "montagnes"];

/** Rubriques phares de la culture Dan, en grandes cartes illustrées. */
export function CultureHighlights({ topics, eyebrow, title, description, link, basePath = "/culture-dan", tone = "dark", hidden, id = "peuple-dan" }: CultureHighlightsProps) {
  if (topics.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          link && (
            <Button asChild variant="outline">
              <AppLink href={link.href}>
                {link.label}
                <Icon icon="solar:arrow-right-linear" aria-hidden />
              </AppLink>
            </Button>
          )
        }
      />
      <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic, i) => (
          <RevealItem as="li" key={topic.key}>
            <article className="group relative h-full overflow-hidden rounded-2xl">
              <MediaImage
                image={topic.images[0]}
                ratio="3/4"
                sizes="(min-width: 1024px) 25vw, 50vw"
                imageClassName="transition-transform duration-700 ease-premium group-hover:scale-105"
                fallback={{ motif: MOTIFS[i % MOTIFS.length], from: "#1d3a2b", to: "#041a11" }}
              />
              <div aria-hidden className="scrim-bottom absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <Icon icon={topic.icon} aria-hidden className="size-7 text-ocre-300" />
                <h3 className="mt-3 font-display text-3xl leading-none text-kola-50">
                  <AppLink href={`${basePath}#${topic.key}`} className="after:absolute after:inset-0">
                    {topic.title}
                  </AppLink>
                </h3>
                <p className="mt-2 text-sm text-kola-200">{topic.intro}</p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
