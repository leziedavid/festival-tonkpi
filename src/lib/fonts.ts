import { Fraunces, Manrope } from "next/font/google";

/** Police de titres : serif expressive, pour le prestige et le patrimoine. */
export const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  // Axe de graisse uniquement : les axes SOFT/opsz alourdissaient le fichier (LCP mobile).
});

/** Police de texte : sans-serif moderne et très lisible. */
export const fontSans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
