import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/types";
import { formatDate } from "@/lib/format";
import { OrdinalText } from "@/components/common/OrdinalText";

const CATEGORY_LABELS: Record<Article["category"], string> = {
  annonce: "Annonce",
  edition: "Édition",
  culture: "Culture",
  partenariat: "Partenariat",
  communique: "Communiqué",
  coulisses: "Coulisses",
};

interface ArticleCardProps {
  article: Article;
  href: string;
  /** Carte mise en avant (plus grande, image large). */
  featured?: boolean;
}

/** Carte d'actualité ; toute la carte est cliquable, le titre porte le lien. */
export function ArticleCard({ article, href, featured = false }: ArticleCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift">
      <MediaImage
        image={article.cover}
        ratio={featured ? "16/9" : "3/2"}
        sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
        imageClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
        fallback={{ motif: "tissage", label: article.editionYear ? String(article.editionYear) : undefined }}
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <Badge variant="laterite">{CATEGORY_LABELS[article.category]}</Badge>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
        <h3 className={featured ? "mt-4 text-display-md" : "mt-4 text-display-sm"}>
          <AppLink href={href} className="after:absolute after:inset-0 group-hover:text-primary">
            <OrdinalText text={article.title} />
          </AppLink>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <span aria-hidden className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
          Lire l&apos;article
          <Icon icon="solar:arrow-right-linear" className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
