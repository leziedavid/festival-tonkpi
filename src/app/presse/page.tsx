import { AppLink, PageHeader, Section, SectionHeading } from "@/components/common";
import { ArticleList, PressKit, PressList } from "@/components/presse";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getNews, getPageVisual, getPressArticles, getPressDocuments } from "@/services";

const PATH = "/presse";
const TITLE = "Infos & Presse";
const DESCRIPTION =
  "Actualités officielles, revue de presse, dossier de presse et accréditation des médias du Festival Tonkpi Nihidaley.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SUBNAV = [
  { label: "Actualités", href: "#actualites" },
  { label: "Revue de presse", href: "#revue-de-presse" },
  { label: "Espace médias", href: "#espace-medias" },
  { label: "Accréditation", href: "#accreditation" },
];

/** /presse : actualités, revue de presse, espace médias et accréditation. */
export default async function PressPage() {
  const [news, pressArticles, documents] = await Promise.all([getNews(), getPressArticles(), getPressDocuments()]);
  const review = [...pressArticles].sort((a, b) => (b.editionYear ?? 0) - (a.editionYear ?? 0));

  return (
    <>
      <PageHeader
        image={await getPageVisual("presse")}
        eyebrow="Médias"
        title={TITLE}
        description="Toute l'actualité du festival, ce qu'en disent les médias et les ressources pour les journalistes."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="tissage"
      >
        <nav aria-label="Rubriques de la page">
          <ul className="flex flex-wrap gap-2">
            {SUBNAV.map((item) => (
              <li key={item.href}>
                <AppLink href={item.href} className="inline-flex rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-gold hover:text-gold">
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <ArticleList articles={news} eyebrow="Actualités" title="Les dernières nouvelles" />

      {review.length > 0 && (
        <Section tone="sand" id="revue-de-presse" aria-labelledby="revue-de-presse-title" container="prose">
          <SectionHeading
            id="revue-de-presse-title"
            eyebrow="Revue de presse"
            title="Ils parlent du festival"
            description="Les articles consacrés au festival dans les médias, édition par édition."
          />
          <PressList articles={review} />
        </Section>
      )}

      <PressKit
        documents={documents}
        accreditation={{
          description: "Journalistes, photographes et vidéastes : adressez votre demande d'accréditation au comité d'organisation en précisant votre média et la couverture envisagée.",
          link: { label: "Demander une accréditation", href: "/contact?objet=presse" },
        }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
