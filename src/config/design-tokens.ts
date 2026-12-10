import type { EditionTheme, MotifVariant, SectionTone } from "@/types";

/**
 * Référentiel des jetons pour la page /design-system.
 * Les valeurs font foi dans src/styles/globals.css ; ce fichier sert à les documenter.
 */
export interface PaletteFamily {
  name: string;
  token: string;
  meaning: string;
  shades: { step: number; hex: string }[];
}

export const palette: PaletteFamily[] = [
  {
    name: "Latérite",
    token: "laterite",
    meaning: "La terre rouge du Tonkpi : couleur principale, actions.",
    shades: [
      { step: 100, hex: "#ffe3c2" },
      { step: 300, hex: "#ffa847" },
      { step: 500, hex: "#c25a00" },
      { step: 600, hex: "#b35200" },
      { step: 800, hex: "#6b3100" },
    ],
  },
  {
    name: "Ocre",
    token: "ocre",
    meaning: "Or des parures : prestige, chiffres clés, accents.",
    shades: [
      { step: 100, hex: "#f7e8c4" },
      { step: 300, hex: "#e5bb5c" },
      { step: 400, hex: "#d4a23c" },
      { step: 600, hex: "#a65300" },
      { step: 800, hex: "#5a2e00" },
    ],
  },
  {
    name: "Forêt",
    token: "foret",
    meaning: "Montagnes de Man et forêt sacrée : nature, tourisme.",
    shades: [
      { step: 100, hex: "#d3e6da" },
      { step: 300, hex: "#74ab8b" },
      { step: 500, hex: "#2d6a4c" },
      { step: 700, hex: "#1e4634" },
      { step: 900, hex: "#0e2319" },
    ],
  },
  {
    name: "Indigo",
    token: "indigo",
    meaning: "Étoffes teintes : institutionnel, presse, business.",
    shades: [
      { step: 100, hex: "#d4deec" },
      { step: 300, hex: "#7895bf" },
      { step: 500, hex: "#36547f" },
      { step: 700, hex: "#243a5e" },
      { step: 900, hex: "#111c2e" },
    ],
  },
  {
    name: "Kola",
    token: "kola",
    meaning: "Bois des masques et coton : textes et fonds.",
    shades: [
      { step: 50, hex: "#fbfaf6" },
      { step: 100, hex: "#f1f2ec" },
      { step: 300, hex: "#c9d3cb" },
      { step: 500, hex: "#4f6a5c" },
      { step: 900, hex: "#072619" },
    ],
  },
];

export const typeScale = [
  { token: "text-display-2xl", label: "Display 2XL", usage: "Titre du hero" },
  { token: "text-display-xl", label: "Display XL", usage: "Bannière d'édition" },
  { token: "text-display-lg", label: "Display LG", usage: "Titre de section" },
  { token: "text-display-md", label: "Display MD", usage: "Sous-section" },
  { token: "text-display-sm", label: "Display SM", usage: "Titre de carte" },
  { token: "text-lead", label: "Lead", usage: "Chapeau" },
] as const;

export const sectionTones: SectionTone[] = ["light", "sand", "dark", "forest", "indigo", "laterite"];

export const motifs: { variant: MotifVariant; label: string }[] = [
  { variant: "losanges", label: "Losanges : tissages" },
  { variant: "montagnes", label: "Montagnes : relief de Man" },
  { variant: "points", label: "Points : scarifications" },
  { variant: "tissage", label: "Tissage : trame de pagne" },
];

/** Exemples d'identités d'édition, pour prévisualisation uniquement. */
export const sampleEditionThemes: { label: string; theme: EditionTheme }[] = [
  {
    label: "Exemple « Forêt »",
    theme: {
      primary: "#2d6a4c",
      primaryForeground: "#fbfaf6",
      accent: "#e5bb5c",
      surface: "#0e2319",
      surfaceForeground: "#fbfaf6",
      motif: "montagnes",
    },
  },
  {
    label: "Exemple « Indigo »",
    theme: {
      primary: "#36547f",
      primaryForeground: "#fbfaf6",
      accent: "#d4a23c",
      surface: "#111c2e",
      surfaceForeground: "#fbfaf6",
      motif: "tissage",
    },
  },
  {
    label: "Exemple « Latérite »",
    theme: {
      primary: "#c25a00",
      primaryForeground: "#fbfaf6",
      accent: "#efd38f",
      surface: "#472000",
      surfaceForeground: "#fbfaf6",
      motif: "losanges",
    },
  },
];
