import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrdinalText, PageHeader } from "@/components/common";
import { ArticleBody, ArticleList, ArticleSkeleton } from "@/components/presse";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatDate } from "@/lib/format";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getArticleBySlug, getArticleSlugs, getEditionSlugs, getRelatedNews } from "@/services";

const BASE = "/presse/actualites";

export async function generateStaticParams() {
  return (await getArticleSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/presse/actualites/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `${BASE}/${article.slug}`,
    image: article.cover?.src,
    article: { publishedTime: article.publishedAt },
  });
}

/** Le slug est lu sous <Suspense> (navigation instantanée) ; chaque article est prérendu. */
export default function ArticlePage({ params }: PageProps<"/presse/actualites/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: Pick<PageProps<"/presse/actualites/[slug]">, "params">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [related, editionSlugs] = await Promise.all([getRelatedNews(slug), getEditionSlugs()]);
  const path = `${BASE}/${article.slug}`;
  const editionSlug = article.editionYear ? String(article.editionYear) : undefined;

  return (
    <>
      <PageHeader
        eyebrow={<time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
        title={<OrdinalText text={article.title} />}
        description={article.excerpt}
        image={article.cover}
        breadcrumbs={[
          { name: "Infos & Presse", path: "/presse" },
          { name: article.title, path },
        ]}
      />
      <ArticleBody
        article={article}
        editionHref={editionSlug && editionSlugs.includes(editionSlug) ? `/editions/${editionSlug}` : undefined}
      />
      <ArticleList articles={related} eyebrow="À lire aussi" title="D'autres actualités" featureFirst={false} tone="sand" emptyMessage={false} id="a-lire-aussi" />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Infos & Presse", path: "/presse" },
          { name: article.title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({ title: article.title, description: article.excerpt, path, publishedAt: article.publishedAt, image: article.cover?.src, author: article.author })}
      />
    </>
  );
}
