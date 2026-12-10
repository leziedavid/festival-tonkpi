/**
 * Contrôle d'intégrité des données (`npm run check:data`, lancé avant chaque build).
 *
 *  1. Contraste WCAG AA (≥ 4,5:1) des identités visuelles d'édition.
 *  2. Unicité des identifiants, slugs et années ; numérotation continue des éditions.
 *  3. Cohérence des statuts : un thème « verified » doit exister et être sourcé.
 *  4. Relations : chaque identifiant référencé par une édition doit exister.
 *
 * Exécuté par Node (suppression native des types) : n'importer ici que des fichiers
 * de `src/data` sans import d'exécution (les `import type` sont effacés).
 */
import { editions } from "../src/data/editions.ts";
import { speakers } from "../src/data/speakers.ts";
import { artisans, exhibitions, villages } from "../src/data/exhibitions.ts";
import { pressArticles } from "../src/data/press.ts";
import { galleryAlbums, videos } from "../src/data/gallery.ts";
import { businessForums } from "../src/data/business.ts";
import { sponsors } from "../src/data/sponsors.ts";
import { partners } from "../src/data/partners.ts";
import { testimonials } from "../src/data/testimonials.ts";
import { editionChronicles } from "../src/data/chronicles.ts";

const errors: string[] = [];
const MIN_CONTRAST = 4.5;
const MUTED_ON_DARK = "#c9d3cb"; // --color-kola-300, texte secondaire des tons sombres

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function unique<T>(label: string, values: T[]) {
  const seen = new Set<T>();
  for (const value of values) {
    if (seen.has(value)) errors.push(`${label} en double : ${String(value)}`);
    seen.add(value);
  }
}

// 1. Contrastes
for (const { year, identity } of editions) {
  const t = identity.theme;
  const pairs: [string, string, string][] = [
    ["primaryForeground / primary", t.primaryForeground, t.primary],
    ["surfaceForeground / surface", t.surfaceForeground, t.surface],
    ["accent / surface", t.accent, t.surface],
    ["texte secondaire / surface", MUTED_ON_DARK, t.surface],
  ];
  for (const [label, fg, bg] of pairs) {
    const ratio = contrast(fg, bg);
    if (ratio < MIN_CONTRAST) errors.push(`${year} : contraste ${label} = ${ratio.toFixed(2)} (< ${MIN_CONTRAST})`);
  }
}

// 2. Unicité et numérotation
unique("id d'édition", editions.map((e) => e.id));
unique("slug d'édition", editions.map((e) => e.slug));
unique("année d'édition", editions.map((e) => e.year));
const numbers = editions.map((e) => e.number).sort((a, b) => a - b);
numbers.forEach((n, i) => n !== i + 1 && errors.push(`Numérotation discontinue : attendu ${i + 1}, trouvé ${n}`));

// 3. Statuts
for (const e of editions) {
  if (e.themeStatus === "verified" && !e.theme) errors.push(`${e.year} : thème « verified » mais vide`);
  if (e.themeStatus !== "verified" && e.theme && e.themeStatus === "to-document")
    errors.push(`${e.year} : thème renseigné mais marqué « to-document »`);
  if (e.status === "verified" && e.sources.length === 0) errors.push(`${e.year} : fiche « verified » sans source`);
  if (e.dates && e.dates.start > e.dates.end) errors.push(`${e.year} : dates inversées`);
}

// 4. Relations
const collections = {
  guestIds: speakers,
  artistIds: speakers,
  artisanIds: artisans,
  villageIds: villages,
  exhibitionIds: exhibitions,
  sponsorIds: sponsors,
  partnerIds: partners,
  articleIds: pressArticles,
  videoIds: videos,
  testimonialIds: testimonials,
} as const;

for (const e of editions) {
  for (const [field, items] of Object.entries(collections)) {
    const known = new Set(items.map((item: { id: string }) => item.id));
    for (const id of e[field as keyof typeof collections]) {
      if (!known.has(id)) errors.push(`${e.year} : ${field} référence « ${id} » introuvable`);
    }
  }
  if (e.businessForumId && !businessForums.some((f) => f.id === e.businessForumId))
    errors.push(`${e.year} : forum « ${e.businessForumId} » introuvable`);
  if (e.galleryAlbumId && !galleryAlbums.some((a) => a.id === e.galleryAlbumId))
    errors.push(`${e.year} : album « ${e.galleryAlbumId} » introuvable`);
}
for (const album of galleryAlbums) {
  if (album.items.length > 10) errors.push(`${album.id} : ${album.items.length} images (10 maximum par édition)`);
}

// Récits d'édition : toutes les rubriques, articles existants.
const CHRONICLE_KEYS = ["presentation", "theme", "objectifs", "activites", "deroulement", "invites", "expositions", "village-artisanal", "forum", "colloque", "animations", "spectacles", "bilan"];
const articleIds = new Set(pressArticles.map((a) => a.id));
for (const e of editions) {
  const chronicle = editionChronicles.find((c) => c.editionYear === e.year);
  if (!chronicle) {
    errors.push(`${e.year} : récit d'édition manquant`);
    continue;
  }
  const keys = chronicle.sections.map((s) => s.key);
  unique(`${e.year} : rubrique`, keys);
  for (const key of CHRONICLE_KEYS) if (!keys.includes(key as never)) errors.push(`${e.year} : rubrique « ${key} » manquante`);
  for (const section of chronicle.sections)
    for (const id of section.articleIds ?? []) if (!articleIds.has(id)) errors.push(`${e.year} / ${section.key} : article « ${id} » introuvable`);
}

if (errors.length) {
  console.error(`[data] ${errors.length} problème(s) :\n - ${errors.join("\n - ")}`);
  process.exit(1);
}
const toDocument = editions.filter((e) => e.status === "to-document").map((e) => e.year);
console.log(`[data] ${editions.length} éditions valides. À documenter : ${toDocument.join(", ") || "aucune"}.`);
