import { Icon } from "@iconify/react";
import { AppLink, CtaBanner, PageHeader } from "@/components/common";
import { ExhibitionGrid, fromArtisan, fromExhibition, fromVillage } from "@/components/exhibition";
import { GallerySection } from "@/components/gallery";
import { CultureHighlights } from "@/components/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getArtisans, getCultureTopics, getExhibitions, getPageVisual, getStandPhotos, getVillages } from "@/services";

const PATH = "/expositions";
const TITLE = "Expositions";
const DESCRIPTION =
  "Expositions photographiques, sculpture, peinture, marché artisanal et villages thématiques : les arts et savoir-faire du pays Dan au Festival Tonkpi Nihidaley.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /expositions : expositions, villages thématiques et artisans du festival. */
export default async function ExhibitionsPage() {
  const [exhibitions, villages, artisans, topics, stands] = await Promise.all([
    getExhibitions(),
    getVillages(),
    getArtisans(),
    getCultureTopics(["masques", "traditions", "villages"]),
    getStandPhotos(),
  ]);

  const becomeExhibitor = (
    <Button asChild variant="outline">
      <AppLink href="/participer#exposant">
        Devenir exposant
        <Icon icon="solar:arrow-right-linear" aria-hidden />
      </AppLink>
    </Button>
  );

  return (
    <>
      <PageHeader
        image={await getPageVisual("expositions")}
        eyebrow="Arts et espaces"
        title="Expositions, villages et savoir-faire"
        description="Photographie, sculpture, peinture, artisanat et saveurs du terroir : le festival ouvre ses espaces aux créateurs du Tonkpi et fait découvrir la richesse des arts Dan."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="losanges"
      >
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <Icon icon="solar:gallery-wide-linear" aria-hidden className="size-4.5 text-gold" />
            {exhibitions.length} expositions
          </li>
          <li className="flex items-center gap-2">
            <Icon icon="solar:home-smile-angle-linear" aria-hidden className="size-4.5 text-gold" />
            {villages.length} villages thématiques
          </li>
        </ul>
      </PageHeader>

      <ExhibitionGrid
        items={exhibitions.map(fromExhibition)}
        eyebrow="Expositions"
        title="Les arts visuels à l'honneur"
        description="Des œuvres qui racontent le Tonkpi, ses paysages, ses habitants et ses traditions."
        emptyMessage="Les expositions de la prochaine édition seront annoncées prochainement."
      />

      <ExhibitionGrid
        id="villages"
        items={villages.map(fromVillage)}
        eyebrow="Villages thématiques"
        title="Les espaces du festival"
        description="Scènes, artisanat, gastronomie : des lieux de rencontre ouverts à tous."
        tone="sand"
        emptyMessage="Les espaces de la prochaine édition seront présentés prochainement."
      />

      <GallerySection
        id="stands"
        items={stands}
        eyebrow="En images"
        title="Stands et produits du terroir"
        description="Visites des stands, produits du terroir et savoir-faire présentés au fil des éditions."
        emptyMessage={false}
      />

      <ExhibitionGrid
        id="artisans"
        items={artisans.map(fromArtisan)}
        eyebrow="Artisans"
        title="Les mains du pays Dan"
        description="Sculpteurs, tisserands, potiers, forgerons : les artisans exposants du festival."
        tone="white"
        emptyMessage="Les artisans exposants seront présentés prochainement."
        emptyAction={becomeExhibitor}
      />

      <CultureHighlights
        topics={topics}
        eyebrow="Patrimoine"
        title="Aux sources de l'art Dan"
        description="Masques, traditions et villages : comprendre l'héritage que célèbrent les expositions."
        link={{ label: "Toute la culture Dan", href: "/culture-dan" }}
      />

      <CtaBanner
        eyebrow="Artistes et artisans"
        title="Exposez au prochain festival"
        description="Présentez vos créations au marché artisanal et dans les espaces d'exposition."
        primary={{ label: "Devenir exposant", href: "/participer#exposant" }}
        secondary={{ label: "Contacter le comité", href: "/contact?objet=exposant" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
