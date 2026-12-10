import type { ReactNode } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Article, SectionTone } from "@/types";
import { cn } from "@/lib/utils";
import { ArticleCard } from "./ArticleCard";

export interface ArticleListProps {
  articles: Article[];
  /** Préfixe des liens d'article : `${basePath}/${slug}`. */
  basePath?: string;
  title?: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  /** Met en avant le premier article. */
  featureFirst?: boolean;
  tone?: SectionTone;
  emptyMessage?: string | false;
  hidden?: boolean;
  id?: string;
}

/** Liste d'actualités en cartes. */
export function ArticleList({
  articles,
  basePath = "/presse/actualites",
  title = "Les dernières actualités",
  eyebrow = "Actualités",
  description,
  action,
  featureFirst = true,
  tone = "light",
  emptyMessage = "Aucune actualité pour le moment.",
  hidden,
  id = "actualites",
}: ArticleListProps) {
  if (articles.length === 0 && emptyMessage === false) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} action={action} />
      {articles.length === 0 ? (
        <EmptyState icon="solar:document-text-linear" title={emptyMessage || ""} />
      ) : (
        <RevealGroup as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => {
            const featured = featureFirst && i === 0 && articles.length > 2;
            return (
              <RevealItem as="li" key={article.id} className={cn(featured && "md:col-span-2 lg:row-span-1")}>
                <ArticleCard article={article} href={`${basePath}/${article.slug}`} featured={featured} />
              </RevealItem>
            );
          })}
        </RevealGroup>
      )}
    </Section>
  );
}
