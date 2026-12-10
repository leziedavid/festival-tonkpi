import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { fontDisplay, fontSans } from "@/lib/fonts";
import { IconRegistry } from "@/lib/icons/registry";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { MotionProvider } from "@/components/common/MotionProvider";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...buildMetadata(),
  title: {
    default: `${siteConfig.name} : ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1b120c",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fontSans.variable} ${fontDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <IconRegistry />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow-lg"
        >
          Aller au contenu
        </a>
        {/* L'en-tête et le pied de page arrivent à l'étape 4 (components/layout). */}
        <MotionProvider>
          <main id="contenu" className="flex flex-1 flex-col">
            {children}
          </main>
        </MotionProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
