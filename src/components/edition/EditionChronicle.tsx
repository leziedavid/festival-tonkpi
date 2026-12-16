import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { ChronicleSectionView } from "@/services";
import type { ChronicleBasis, ChronicleSectionKey, SectionTone } from "@/types";

/** Titre et icône de chaque rubrique, dans l'ordre du sommaire. */
const RUBRICS: Record<ChronicleSectionKey, { title: string; icon: string }> = {
  presentation: {
    title: "Présentation de l'édition",
    icon: "solar:book-2-linear",
  },
  theme: { title: "Thème", icon: "solar:lightbulb-linear" },
  objectifs: { title: "Objectifs", icon: "solar:target-linear" },
  activites: {
    title: "Activités principales",
    icon: "solar:star-fall-minimalistic-2-linear",
  },
  deroulement: {
    title: "Déroulement de l'événement",
    icon: "solar:calendar-linear",
  },
  invites: {
    title: "Invités et personnalités",
    icon: "solar:users-group-rounded-linear",
  },
  expositions: { title: "Expositions", icon: "solar:gallery-wide-linear" },
  "village-artisanal": {
    title: "Village artisanal",
    icon: "solar:shop-2-linear",
  },
  forum: { title: "Forum économique", icon: "solar:chart-2-linear" },
  colloque: {
    title: "Colloque scientifique",
    icon: "solar:microphone-3-linear",
  },
  animations: {
    title: "Animations culturelles",
    icon: "solar:confetti-linear",
  },
  spectacles: {
    title: "Spectacles et concerts",
    icon: "solar:music-notes-linear",
  },
  bilan: {
    title: "Bilan de l'édition",
    icon: "solar:medal-ribbon-star-linear",
  },
};

/** La galerie est une section à part : le sommaire la place avant le bilan. */
const GALLERY_LINK = {
  id: "galerie",
  title: "Galerie photos",
  icon: "solar:camera-linear",
};

export interface EditionChronicleProps {
  year: number;
  sections: ChronicleSectionView[];
  /** Ancre de la galerie, si l'édition en a une. */
  hasGallery?: boolean;
  tone?: SectionTone;
}

const anchor = (key: ChronicleSectionKey) => `recit-${key}`;

/**
 * Récit complet d'une édition : sommaire collant et 13 rubriques (la galerie suit plus bas).
 * Les textes de présentation rédigés pour le site sont signalés ; les autres citent leurs sources.
 */
export function EditionChronicle({
  year,
  sections,
  hasGallery = false,
  tone = "light",
}: EditionChronicleProps) {
  if (sections.length === 0) return null;
  const toc = sections.flatMap((section) => {
    const entry = { id: anchor(section.key), ...RUBRICS[section.key] };
    return section.key === "bilan" && hasGallery
      ? [GALLERY_LINK, entry]
      : [entry];
  });

  return (
    <Section tone={tone} id="recit" aria-labelledby="recit-title">
      <SectionHeading
        id="recit-title"
        eyebrow={`Édition ${year}`}
        title="Revivre l'édition"
        description="Le thème, les invités, le programme jour après jour et ce qu'il en reste."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <nav
          aria-label={`Sommaire de l'édition ${year}`}
          className="min-w-0 lg:col-span-4 xl:col-span-3"
        >
          <ol className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:sticky lg:top-28 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
            {toc.map((entry) => (
              <li key={entry.id} className="shrink-0">
                <a
                  href={`#${entry.id}`}
                  className="flex items-center gap-2.5 rounded-none border border-border px-3.5 py-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:border-primary hover:text-foreground lg:rounded-lg lg:border-transparent lg:px-3"
                >
                  <Icon
                    icon={entry.icon}
                    aria-hidden
                    className="size-4 shrink-0 text-gold"
                  />
                  {entry.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-14 lg:col-span-8 xl:col-span-9">
          {sections.map((section) => (
            <ChronicleBlock key={section.key} section={section} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function ChronicleBlock({ section }: { section: ChronicleSectionView }) {
  const { title, icon } = RUBRICS[section.key];
  const id = anchor(section.key);
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-border pt-8 first:border-t-0 first:pt-0"
    >
      <Reveal>
        <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex size-11 items-center justify-center rounded-none bg-primary/10 text-primary">
            <Icon icon={icon} aria-hidden className="size-5" />
          </span>
          <h3 id={`${id}-title`} className="font-display text-3xl leading-none md:text-3xl">
            {title}
          </h3>
          <BasisBadge basis={section.basis} />
        </header>

        <div className="mt-5 max-w-3xl space-y-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {section.items && section.items.length > 0 && (
          <ul className="mt-6 grid max-w-3xl gap-2.5 sm:grid-cols-2">
            {section.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-border bg-card px-4 py-3 text-[0.9375rem] leading-snug"
              >
                <Icon
                  icon="solar:check-circle-linear"
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-primary"
                />
                {item}
              </li>
            ))}
          </ul>
        )}

        {section.moments && section.moments.length > 0 && (
          <ol className="mt-8 max-w-3xl space-y-6 border-l-2 border-primary/30 pl-6">
            {section.moments.map((moment) => (
              <li key={moment.label} className="relative">
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-[1.95rem] size-3.5 rounded-none border-2 border-primary bg-background"
                />
                <p className="flex flex-wrap items-center gap-2 font-display text-lg text-foreground">
                  {moment.label}
                  {moment.basis !== section.basis && (
                    <BasisBadge basis={moment.basis} />
                  )}
                </p>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  {moment.text}
                </p>
              </li>
            ))}
          </ol>
        )}

        {section.articles.length > 0 && (
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <span className="eyebrow">Sources</span>
            {section.articles.map((article) =>
              article.url ? (
                <AppLink
                  key={article.id}
                  href={article.url}
                  className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                >
                  <Icon
                    icon="solar:document-text-linear"
                    aria-hidden
                    className="size-4 text-gold"
                  />
                  {article.outlet}
                  <span className="sr-only">
                    {" "}
                    : {article.title} (nouvel onglet)
                  </span>
                </AppLink>
              ) : (
                <span key={article.id}>{article.outlet}</span>
              ),
            )}
          </p>
        )}
      </Reveal>
    </article>
  );
}

/** « Texte de présentation » : rédigé pour le site, sans fait inventé ; les textes sourcés n'ont pas de badge. */
function BasisBadge({ basis }: { basis: ChronicleBasis }) {
  if (basis === "sourced") return null;
  return (
    <span
      title="Texte rédigé pour le site à partir de l'esprit du festival, à compléter par le comité d'organisation."
      className="inline-flex items-center gap-1.5 rounded-none border border-dashed border-border px-2.5 py-0.5 text-xs text-muted-foreground"
    >
      <Icon
        icon="solar:pen-new-square-linear"
        aria-hidden
        className="size-3.5"
      />
      Texte de présentation
    </span>
  );
}
