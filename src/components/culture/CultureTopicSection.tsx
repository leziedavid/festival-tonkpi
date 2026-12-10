import { Icon } from "@iconify/react";
import { MediaImage } from "@/components/common/MediaImage";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils";
import type { CultureTopic, MotifVariant, SectionTone } from "@/types";

export interface CultureTopicSectionProps {
  topic: CultureTopic;
  /** Image à droite au lieu de gauche (alternance). */
  reverse?: boolean;
  motif?: MotifVariant;
  tone?: SectionTone;
  hidden?: boolean;
}

/** Une rubrique de la culture Dan : visuel, texte, points clés. L'ancre est la clé (#masques). */
export function CultureTopicSection({ topic, reverse = false, motif = "losanges", tone = "light", hidden }: CultureTopicSectionProps) {
  const [cover, ...others] = topic.images;
  return (
    <Section tone={tone} hidden={hidden} id={topic.key} spacing="md" className="scroll-mt-20" aria-labelledby={`${topic.key}-title`}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal preset="fadeIn" className={cn("relative", reverse && "lg:order-last")}>
          <MediaImage
            image={cover}
            ratio="4/3"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="rounded-2xl"
            fallback={{ motif, from: "#33241a", to: "#120b07" }}
          />
          <span className="absolute -bottom-5 left-6 flex size-14 items-center justify-center rounded-full bg-kola-900 text-ocre-300 shadow-lift">
            <Icon icon={topic.icon} aria-hidden className="size-7" />
          </span>
          {others.length > 0 && (
            <div className="mt-8 grid grid-cols-3 gap-3">
              {others.slice(0, 3).map((image) => (
                <MediaImage key={image.src} image={image} ratio="1/1" sizes="15vw" className="rounded-xl" />
              ))}
            </div>
          )}
        </Reveal>
        <div>
          <h3 id={`${topic.key}-title`} className="text-display-md font-medium">
            {topic.title}
          </h3>
          <p className="mt-4 text-lead text-foreground/85">{topic.intro}</p>
          <Reveal className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            {topic.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          {topic.highlights && topic.highlights.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {topic.highlights.map((item) => (
                <li key={item} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
