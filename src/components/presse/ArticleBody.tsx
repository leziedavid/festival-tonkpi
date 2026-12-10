import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { OrdinalText } from "@/components/common/OrdinalText";
import { Section } from "@/components/common/Section";
import type { Article } from "@/types";

interface ArticleBodyProps {
  article: Pick<Article, "body" | "editionYear" | "author">;
  /** Lien vers la fiche de l'édition liée. */
  editionHref?: string;
  backHref?: string;
}

/** Corps d'une actualité, en colonne de lecture. */
export function ArticleBody({ article, editionHref, backHref = "/presse" }: ArticleBodyProps) {
  return (
    <Section tone="light" container="prose" aria-label="Article">
      <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
        {article.body.map((paragraph) => (
          <p key={paragraph}>
            <OrdinalText text={paragraph} />
          </p>
        ))}
      </div>
      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm">
        <AppLink href={backHref} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          <Icon icon="solar:arrow-left-linear" aria-hidden />
          Toutes les actualités
        </AppLink>
        {editionHref && article.editionYear && (
          <AppLink href={editionHref} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Découvrir l&apos;édition {article.editionYear}
            <Icon icon="solar:arrow-right-linear" aria-hidden />
          </AppLink>
        )}
      </footer>
    </Section>
  );
}
