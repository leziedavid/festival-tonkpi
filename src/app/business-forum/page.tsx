import { Icon } from "@iconify/react";
import { BusinessForum, ForumHistory } from "@/components/business";
import { AppLink, CtaBanner, PageHeader } from "@/components/common";
import { RegionIntro } from "@/components/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getBusinessForums, getCurrentEdition, getInvestmentSectors, getPageVisual, getRegion } from "@/services";

const PATH = "/business-forum";
const TITLE = "Business Forum";
const DESCRIPTION =
  "Le Business Forum du Festival Tonkpi Nihidaley réunit acteurs publics et privés autour des opportunités d'investissement de la région du Tonkpi : tourisme, industries culturelles, agriculture.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /business-forum : le forum économique du festival et les atouts du territoire. */
export default async function BusinessForumPage() {
  const [forums, sectors, region, current] = await Promise.all([
    getBusinessForums(),
    getInvestmentSectors(),
    getRegion(),
    getCurrentEdition(),
  ]);
  const [latest] = forums;

  return (
    <>
      <PageHeader
        image={await getPageVisual("business-forum")}
        eyebrow={TITLE}
        title="La culture, moteur de l'investissement"
        description="Depuis 2017, chaque édition a son forum économique. Institutions, entreprises et porteurs de projets y discutent de ce que le Tonkpi peut devenir."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="tissage"
        mountainsClassName="text-indigo-700"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="gold">
            <AppLink href="/contact?objet=partenariat">
              <Icon icon="solar:hand-shake-linear" aria-hidden />
              Devenir partenaire du forum
            </AppLink>
          </Button>
          <Button asChild size="lg" variant="outline">
            <AppLink href="#secteurs">Secteurs d&apos;opportunité</AppLink>
          </Button>
        </div>
      </PageHeader>

      <BusinessForum
        id="secteurs"
        forum={latest}
        sectors={sectors}
        eyebrow={latest ? `Forum ${latest.editionYear}` : TITLE}
        description="Les secteurs sur lesquels la région mise."
      />

      <RegionIntro region={region} eyebrow="Le territoire" title="Un territoire d'opportunités" link={{ label: "Découvrir la culture Dan", href: "/culture-dan" }} />

      <ForumHistory forums={forums} upcomingYear={current.year} />

      <CtaBanner
        eyebrow="Investisseurs et partenaires"
        title="Rejoignez le prochain Business Forum"
        description="Une entreprise, une institution ou un projet à présenter ? Écrivez au comité d'organisation."
        primary={{ label: "Contacter le comité", href: "/contact?objet=partenariat" }}
        secondary={{ label: "Toutes les façons de participer", href: "/participer" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
