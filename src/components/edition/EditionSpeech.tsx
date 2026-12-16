import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import type { SectionTone, Speech } from "@/types";

export interface EditionSpeechProps {
  speech?: Speech;
  eyebrow?: string;
  tone?: SectionTone;
  hidden?: boolean;
}

/** Discours d'ouverture : extrait, orateur et lien vers le texte ou la vidéo. Masqué sans discours. */
export function EditionSpeech({ speech, eyebrow = "Discours d'ouverture", tone = "edition", hidden }: EditionSpeechProps) {
  if (!speech) return null;
  return (
    <Section tone={tone} hidden={hidden} id="discours" aria-label={eyebrow} container="prose">
      <Reveal as="figure" className="text-center">
        <p className="eyebrow">{eyebrow}</p>
        {speech.title && <h2 className="mt-4 text-display-md font-medium">{speech.title}</h2>}
        {speech.excerpt && (
          <blockquote className="mt-8 space-y-4 font-sans font-light text-xl leading-relaxed italic md:text-2xl">
            {speech.excerpt.map((paragraph) => (
              <p key={paragraph}>« {paragraph} »</p>
            ))}
          </blockquote>
        )}
        <figcaption className="mt-8">
          <span className="block font-semibold">{speech.speakerName}</span>
          {speech.speakerRole && <span className="block text-sm text-muted-foreground">{speech.speakerRole}</span>}
        </figcaption>
        {(speech.documentUrl || speech.videoUrl) && (
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-semibold text-edition-accent">
            {speech.documentUrl && (
              <AppLink href={speech.documentUrl} className="inline-flex items-center gap-2 hover:underline">
                <Icon icon="solar:document-text-linear" aria-hidden /> Lire le discours
              </AppLink>
            )}
            {speech.videoUrl && (
              <AppLink href={speech.videoUrl} className="inline-flex items-center gap-2 hover:underline">
                <Icon icon="solar:play-circle-linear" aria-hidden /> Voir la vidéo
              </AppLink>
            )}
          </div>
        )}
      </Reveal>
    </Section>
  );
}
