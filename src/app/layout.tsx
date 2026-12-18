import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { fontDisplay, fontMono } from "@/lib/fonts";
import { IconRegistry } from "@/lib/icons/registry";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { MotionProvider } from "@/components/common/MotionProvider";
import { themeInitScript } from "@/lib/theme";
import { SiteFooter, SiteHeader } from "@/components/layout";
import { editionLabel } from "@/lib/format";
import { getCurrentEdition, getFestival, getFooterNavigation, getMainNavigation } from "@/services";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...buildMetadata(),
  title: {
    default: `${siteConfig.name} : ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "culture",
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#072619",
  colorScheme: "light dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [navigation, footerGroups, festival, currentEdition] = await Promise.all([
    getMainNavigation(),
    getFooterNavigation(),
    getFestival(),
    getCurrentEdition(),
  ]);
  const cta = navigation.find((item) => item.highlight);

  return (
    <html lang="fr" className={`${fontMono.variable} ${fontDisplay.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Thème clair/sombre posé avant l'affichage (pas de flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <IconRegistry />
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow-lg" >
          Aller au contenu
        </a>
        <MotionProvider>
          <SiteHeader
            items={navigation}
            cta={cta}
            menuNote={`${editionLabel(currentEdition.number)} · ${currentEdition.theme ?? currentEdition.year}`}
          />
          <main id="contenu" className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter
            groups={footerGroups}
            description={festival.mission[0]}
            contacts={festival.contacts}
            socials={festival.socials}
            yearsLabel={`${festival.foundedYear} – ${festival.currentEditionYear}`}
            theme={currentEdition.identity.theme}
          />
        </MotionProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
