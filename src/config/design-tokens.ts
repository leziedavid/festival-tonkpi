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
      { step: 100, hex: "#f5d9cd" },
      { step: 300, hex: "#dd8665" },
      { step: 500, hex: "#a53b22" },
      { step: 600, hex: "#8c301b" },
      { step: 800, hex: "#561d11" },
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
      { step: 600, hex: "#8a5a12" },
      { step: 800, hex: "#4d310a" },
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
      { step: 50, hex: "#fbf7f0" },
      { step: 100, hex: "#f3e9d8" },
      { step: 300, hex: "#d9cbb6" },
      { step: 500, hex: "#6b5a4c" },
      { step: 900, hex: "#1b120c" },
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
    label: "Exemple « Forêt »",
    theme: {
      primary: "#2d6a4c",
      primaryForeground: "#fbf7f0",
      accent: "#e5bb5c",
      surface: "#0e2319",
      surfaceForeground: "#fbf7f0",
      motif: "montagnes",
    },
  },
  {
    label: "Exemple « Indigo »",
    theme: {
      primary: "#36547f",
      primaryForeground: "#fbf7f0",
      accent: "#d4a23c",
      surface: "#111c2e",
      surfaceForeground: "#fbf7f0",
      motif: "tissage",
    },
  },
  {
    label: "Exemple « Latérite »",
    theme: {
      primary: "#a53b22",
      primaryForeground: "#fbf7f0",
      accent: "#efd38f",
      surface: "#3b140c",
      surfaceForeground: "#fbf7f0",
      motif: "losanges",
    },
  },
];
