import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { RichText, SectionTone, Source } from "@/types";

export interface EditionReviewProps {
  assessment?: RichText;
  outlook?: RichText;
  sources: Source[];
  title?: string;
  eyebrow?: string;
  tone?: SectionTone;
  hidden?: boolean;
}

/** Bilan, perspectives et sources de la fiche (les sources s'affichent toujours, gage de fiabilité). */
export function EditionReview({ assessment, outlook, sources, title = "Bilan et perspectives", eyebrow = "Mémoire du festival", tone = "white", hidden }: EditionReviewProps) {
  const hasReview = Boolean(assessment?.length || outlook?.length);
  if (!hasReview && sources.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} spacing="md" id="bilan" aria-labelledby={hasReview ? "bilan-title" : undefined} aria-label={hasReview ? undefined : "Sources"}>
      {hasReview && (
        <>
          <SectionHeading id="bilan-title" eyebrow={eyebrow} title={title} />
          <div className="grid gap-10 md:grid-cols-2">
            <TextBlock title="Bilan" icon="solar:chart-2-linear" paragraphs={assessment} />
            <TextBlock title="Perspectives" icon="solar:telescope-linear" paragraphs={outlook} />
          </div>
        </>
      )}
      {sources.length > 0 && (
        <div className={hasReview ? "mt-14 border-t border-border pt-8" : undefined}>
          <h2 className="eyebrow">Sources</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {sources.map((source) => (
              <li key={source.label} className="flex items-center gap-2">
                <Icon icon="solar:link-minimalistic-2-linear" aria-hidden className="size-4 text-gold" />
                {source.url ? (
                  <AppLink href={source.url} className="underline-offset-4 hover:text-foreground hover:underline">
                    {source.label}
                  </AppLink>
                ) : (
                  source.label
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

function TextBlock({ title, icon, paragraphs }: { title: string; icon: string; paragraphs?: RichText }) {
  if (!paragraphs?.length) return null;
  return (
    <Reveal>
      <h3 className="flex items-center gap-2 font-display text-3xl leading-none">
        <Icon icon={icon} aria-hidden className="size-6 text-gold" />
        {title}
      </h3>
      <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Reveal>
  );
}
