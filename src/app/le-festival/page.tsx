import { CtaBanner, FAQ, PageHeader, Statistics } from "@/components/common";
import { EditionThemes } from "@/components/edition";
import { FestivalIntro } from "@/components/home";
import { InitiatorSection } from "@/components/initiator";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getEditionSummaries, getFaq, getFestival, getFestivalStatistics, getInitiator, getPageVisual } from "@/services";

const PATH = "/le-festival";
const TITLE = "Le Festival";
const DESCRIPTION =
  "Mission, valeurs, histoire et initiateur du Festival Tonkpi Nihidaley, le Festival des Arts et de la Culture Dan créé en 2017 à Man.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /le-festival : mission, initiateur, thèmes des éditions, chiffres et questions sur le festival. */
export default async function FestivalPage() {
  const [festival, initiator, editions, statistics, faq] = await Promise.all([
    getFestival(),
    getInitiator(),
    getEditionSummaries(),
    getFestivalStatistics(),
    getFaq(),
  ]);
  const { city, region, country } = festival.location;

  return (
    <>
      <PageHeader
        image={await getPageVisual("le-festival")}
        eyebrow={`Depuis ${festival.foundedYear}`}
        title={festival.name}
        description={`${festival.tagline}. Chaque année à ${city}, au cœur de la région du ${region} (${country}).`}
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="losanges"
      />

      <FestivalIntro
        images={festival.introImages}
        eyebrow="Notre mission"
        title="La culture, moteur du Tonkpi"
        mission={festival.mission}
        values={festival.values}
        foundedYear={festival.foundedYear}
      />

      <InitiatorSection initiator={initiator} eyebrow="L'initiateur" title="Une vision pour le Tonkpi" detailed />

      <EditionThemes
        editions={[...editions].reverse()}
        description="Chaque édition explore un thème qui relie le patrimoine Dan aux enjeux de son temps."
      />

      <Statistics items={statistics} title="Le festival en chiffres" eyebrow="Repères" />

      <FAQ items={faq.filter((item) => item.category === "festival")} title="Questions sur le festival" eyebrow="FAQ" tone="sand" />

      <CtaBanner
        eyebrow="Rejoignez-nous"
        title="Prenez part à la prochaine édition"
        description="Visiteur, artisan, partenaire ou investisseur : le Tonkpi vous attend."
        primary={{ label: "Participer", href: "/participer" }}
        secondary={{ label: "Les éditions", href: "/editions" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
