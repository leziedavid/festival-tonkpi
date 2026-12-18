import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Convertit un chemin relatif en URL absolue du site. */
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetadataInput {
  title?: string;
  description?: string;
  /** Chemin de la page, ex. « /editions/2026 » (sert au canonical). */
  path?: string;
  /** Image OpenGraph relative à /public. */
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Page d'article : OpenGraph de type « article » avec sa date de publication. */
  article?: { publishedTime: string };
}

/**
 * Construit les métadonnées d'une page (canonical, OpenGraph, Twitter Card).
 * À utiliser dans `export const metadata` ou `generateMetadata` de chaque route.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.ogImage,
  keywords = [],
  noIndex = false,
  article,
}: PageMetadataInput = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  return {
    title: title ?? { absolute: `${siteConfig.name} : ${siteConfig.tagline}` },
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: { canonical: path },
    openGraph: {
      ...(article ? { type: "article" as const, publishedTime: article.publishedTime } : { type: "website" as const }),
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle, type: image.endsWith(".png") ? "image/png" : "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [{ url: image, alt: fullTitle }] },
    // Sans noIndex, la clé est absente : la page garde les règles robots du layout racine.
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/* ---------- JSON-LD (schema.org) ---------- */

export type JsonLdObject = Record<string, unknown>;

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/logos/logo.png"),
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: "CI",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

interface EventJsonLdInput {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  path: string;
  image?: string;
  location?: string;
}

export function eventJsonLd(event: EventJsonLdInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: absoluteUrl(event.path),
    image: absoluteUrl(event.image ?? siteConfig.ogImage),
    location: {
      "@type": "Place",
      name: event.location ?? siteConfig.city,
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.city,
        addressRegion: siteConfig.region,
        addressCountry: "CI",
      },
    },
    organizer: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    description: siteConfig.description,
  };
}

interface ArticleJsonLdInput {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  image?: string;
  author?: string;
}

/** Actualité publiée par le festival (schema.org NewsArticle). */
export function articleJsonLd(article: ArticleJsonLdInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    mainEntityOfPage: absoluteUrl(article.path),
    image: absoluteUrl(article.image ?? siteConfig.ogImage),
    author: { "@type": "Organization", name: article.author ?? siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: absoluteUrl("/logos/logo.png") } },
  };
}
