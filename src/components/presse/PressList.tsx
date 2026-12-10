import { Icon } from "@iconify/react";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { PressArticle } from "@/types";
import { formatDate } from "@/lib/format";
import { OrdinalText } from "@/components/common/OrdinalText";

interface PressListProps {
  articles: PressArticle[];
  className?: string;
}

/** Revue de presse : articles externes, ouverts dans un nouvel onglet. */
export function PressList({ articles, className }: PressListProps) {
  if (articles.length === 0) return null;
  return (
    <ul className={className ?? "divide-y divide-border border-y border-border"}>
      {articles.map((article) => {
        const body = (
          <>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-gold">
              <Icon icon="solar:document-text-linear" aria-hidden className="size-5" />
            </span>
            <span className="flex-1">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-wide text-muted-foreground uppercase">
                <span className="font-semibold text-gold">{article.outlet}</span>
                {article.publishedAt && <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
                {article.editionYear && <span>Édition {article.editionYear}</span>}
              </span>
              <span className="mt-1 block font-display text-lg"><OrdinalText text={article.title} /></span>
              {!article.url && <StatusBadge status="to-document" label="Lien à retrouver" className="mt-2" />}
            </span>
            {article.url && <Icon icon="solar:arrow-right-up-linear" aria-hidden className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />}
          </>
        );
        return (
          <li key={article.id}>
            {article.url ? (
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-5">
                {body}
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            ) : (
              <div className="flex items-start gap-4 py-5">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
