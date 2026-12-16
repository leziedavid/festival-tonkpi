import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { EditionThemeScope } from "@/components/common/EditionThemeScope";
import { MediaImage } from "@/components/common/MediaImage";
import { FlagStripe } from "@/components/common/Motif";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { EditionSummary } from "@/types";
import { editionLabel } from "@/lib/format";
import { OrdinalText } from "@/components/common/OrdinalText";

interface EditionCardProps {
  edition: EditionSummary;
  /** Préfixe des liens : `${basePath}/${slug}`. */
  basePath?: string;
}

/** Carte d'édition aux couleurs de son identité. */
export function EditionCard({ edition, basePath = "/editions" }: EditionCardProps) {
  const { theme } = edition.identity;
  return (
    <EditionThemeScope theme={theme}>
      <article className="tone-edition group relative flex h-full flex-col overflow-hidden rounded-2xl bg-background text-foreground shadow-soft transition-shadow duration-500 hover:shadow-lift">
        <MediaImage
          image={edition.identity.banner}
          ratio="16/10"
          imageClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
          fallback={{ motif: theme.motif, from: theme.primary, to: theme.surface, label: String(edition.year) }}
        />
        <div className="flex flex-1 flex-col p-6">
          <FlagStripe className="mb-4 w-14" />
          <p className="eyebrow"><OrdinalText text={editionLabel(edition.number)} /></p>
          <h3 className="mt-2 font-display text-3xl leading-none">
            <AppLink href={`${basePath}/${edition.slug}`} className="after:absolute after:inset-0">
              {edition.theme ?? `Édition ${edition.year}`}
            </AppLink>
          </h3>
          <StatusBadge status={edition.themeStatus} label="Thème à documenter" className="mt-3" />
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{edition.summary}</p>
          <span aria-hidden className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-edition-accent">
            Explorer {edition.year}
            <Icon icon="solar:arrow-right-linear" className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </EditionThemeScope>
  );
}
