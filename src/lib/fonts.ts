import { Bebas_Neue, Space_Mono } from "next/font/google";

/** Police de titres : capitales condensées (Bebas Neue), toujours en majuscules. */
export const fontDisplay = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

/** Police « interface » : sur-titres, menu, boutons, chapeaux (Space Mono, majuscules espacées). */
export const fontMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});
