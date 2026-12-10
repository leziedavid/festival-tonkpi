import { CtaBanner, PageHeader, Statistics } from "@/components/common";
import { EditionGrid } from "@/components/edition";
import { JsonLd } from "@/components/seo/JsonLd";
import { Timeline } from "@/components/timeline";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getEditionSummaries, getFestival, getFestivalStatistics, getPageVisual, getTimeline } from "@/services";

const PATH = "/editions";
const TITLE = "Les éditions";
const DESCRIPTION =
  "De 2017 à aujourd'hui, la mémoire du Festival Tonkpi Nihidaley : thèmes, temps forts et identité visuelle de chaque édition.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /editions : chronologie complète puis grille des éditions. */
export default async function EditionsPage() {
  const [festival, timeline, summaries, statistics] = await Promise.all([
    getFestival(),
    getTimeline(),
    getEditionSummaries(),
    getFestivalStatistics(),
  ]);
  const first = summaries[0];
  const last = summaries.at(-1);

  return (
    <>
      <PageHeader
        image={await getPageVisual("editions")}
        eyebrow={first && last ? `${first.year} – ${last.year}` : "Chronologie"}
        title={TITLE}
        description={`Chaque édition du ${festival.name} porte un thème et une identité visuelle propres. Retrouvez ici la mémoire officielle du festival, enrichie au fil des archives.`}
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="tissage"
      />
      <Statistics items={statistics} tone="light" title="Le festival en chiffres" eyebrow="Repères" />
      <Timeline
        entries={timeline}
        eyebrow="Chronologie officielle"
        title="Une histoire en plusieurs actes"
        description="Les éditions dont le thème reste à confirmer sont signalées : rien n'est publié sans source."
      />
      <EditionGrid editions={summaries} />
      <CtaBanner
        eyebrow="Archives"
        title="Aidez-nous à écrire la mémoire du festival"
        description="Certaines éditions sont encore mal documentées. Si vous avez des photos, des articles ou un ancien programme, ils nous seront utiles."
        primary={{ label: "Transmettre des archives", href: "/contact?objet=archives" }}
        secondary={{ label: "Voir la galerie", href: "/galerie" }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
