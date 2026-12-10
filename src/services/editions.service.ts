import type {
  ChronicleSection,
  Edition,
  EditionDetails,
  EditionSummary,
  PressArticle,
} from "@/types";
import { editionChronicles } from "@/data/chronicles";
import { editions } from "@/data/editions";
import { festival } from "@/data/festival";
import { speakers } from "@/data/speakers";
import { artisans, exhibitions, villages } from "@/data/exhibitions";
import { sponsors } from "@/data/sponsors";
import { partners } from "@/data/partners";
import { pressArticles } from "@/data/press";
import { galleryAlbums, videos } from "@/data/gallery";
import { testimonials } from "@/data/testimonials";
import { businessForums } from "@/data/business";
import { getProgramme } from "./programme.service";
import { pickByIds } from "./utils";

function toSummary(edition: Edition): EditionSummary {
  const {
    id,
    number,
    year,
    slug,
    theme,
    themeStatus,
    identity,
    summary,
    dates,
    status,
    context,
  } = edition;
  return {
    id,
    number,
    year,
    slug,
    theme,
    themeStatus,
    identity,
    summary,
    dates,
    status,
    context,
  };
}

const byYear = (a: Edition, b: Edition) => a.year - b.year;

/** Toutes les éditions, de la plus ancienne à la plus récente. */
export async function getEditions(): Promise<Edition[]> {
  return [...editions].sort(byYear);
}

export async function getEditionSummaries(): Promise<EditionSummary[]> {
  return (await getEditions()).map(toSummary);
}

/** Slugs pour generateStaticParams. */
export async function getEditionSlugs(): Promise<string[]> {
  return (await getEditions()).map((edition) => edition.slug);
}

export async function getEditionBySlug(
  slug: string,
): Promise<Edition | undefined> {
  return editions.find((edition) => edition.slug === slug);
}

/** Édition mise en avant (année courante définie dans festival.ts). */
export async function getCurrentEdition(): Promise<Edition> {
  const current = editions.find(
    (edition) => edition.year === festival.currentEditionYear,
  );
  return current ?? [...editions].sort(byYear).at(-1)!;
}

/** Édition complète, relations résolues, avec éditions précédente et suivante. */
export async function getEditionDetails(
  slug: string,
): Promise<EditionDetails | undefined> {
  const sorted = await getEditions();
  const index = sorted.findIndex((edition) => edition.slug === slug);
  if (index === -1) return undefined;
  const edition = sorted[index];

  return {
    ...edition,
    // Le programme de l'édition en cours vit dans data/programme.ts.
    programme:
      edition.programme.length > 0
        ? edition.programme
        : await getProgramme(edition.year),
    guests: pickByIds(speakers, edition.guestIds),
    artists: pickByIds(speakers, edition.artistIds),
    artisans: pickByIds(artisans, edition.artisanIds),
    villages: pickByIds(villages, edition.villageIds),
    exhibitions: pickByIds(exhibitions, edition.exhibitionIds),
    sponsors: pickByIds(sponsors, edition.sponsorIds),
    partners: pickByIds(partners, edition.partnerIds),
    pressArticles: pickByIds(pressArticles, edition.articleIds),
    videos: pickByIds(videos, edition.videoIds),
    testimonials: pickByIds(testimonials, edition.testimonialIds),
    businessForum: businessForums.find(
      (forum) => forum.id === edition.businessForumId,
    ),
    galleryAlbum: galleryAlbums.find(
      (album) => album.id === edition.galleryAlbumId,
    ),
    previous: index > 0 ? toSummary(sorted[index - 1]) : undefined,
    next: index < sorted.length - 1 ? toSummary(sorted[index + 1]) : undefined,
  };
}

/** Rubrique du récit avec ses articles résolus. */
export type ChronicleSectionView = ChronicleSection & {
  articles: PressArticle[];
};

/** Récit complet d'une édition (présentation, déroulement, invités, bilan...). */
export async function getEditionChronicle(
  year: number,
): Promise<ChronicleSectionView[]> {
  const chronicle = editionChronicles.find(
    (entry) => entry.editionYear === year,
  );
  return (chronicle?.sections ?? []).map((section) => ({
    ...section,
    articles: (section.articleIds ?? []).flatMap(
      (id) => pressArticles.find((article) => article.id === id) ?? [],
    ),
  }));
}
