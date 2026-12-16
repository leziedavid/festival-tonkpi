import {
  AppLink,
  PageHeader,
  Section,
  SectionHeading,
  Statistics,
} from "@/components/common";
import {
  ArticleList,
  PressEditionReviews,
  PressKit,
} from "@/components/presse";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import {
  getNews,
  getPageVisual,
  getPressDocuments,
  getPressEditionReviews,
  getPressOutlets,
  getPressStatistics,
} from "@/services";

const PATH = "/presse";
const TITLE = "Infos & Presse";
const DESCRIPTION =
  "Actualités officielles, revue de presse, dossier de presse et accréditation des médias du Festival Tonkpi Nihidaley.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const SUBNAV = [
  { label: "Actualités", href: "#actualites" },
  { label: "Revue de presse", href: "#revue-de-presse" },
  { label: "Espace médias", href: "#espace-medias" },
  { label: "Accréditation", href: "#accreditation" },
];

/** /presse : actualités, revue de presse, espace médias et accréditation. */
export default async function PressPage() {
  const [news, reviews, documents, stats, outlets] = await Promise.all([
    getNews(),
    getPressEditionReviews(),
    getPressDocuments(),
    getPressStatistics(),
    getPressOutlets(),
  ]);

  return (
    <>
      <PageHeader
        image={await getPageVisual("presse")}
        eyebrow="Médias"
        title={TITLE}
        description="Les nouvelles du festival, la revue de presse et les informations pour les journalistes."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="tissage"
      >
        <nav aria-label="Rubriques de la page">
          <ul className="flex flex-wrap gap-2">
            {SUBNAV.map((item) => (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  className="inline-flex border border-border px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors hover:border-gold hover:text-gold"
                >
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <ArticleList
        articles={news}
        eyebrow="Actualités"
        title="Les dernières nouvelles"
      />

      <Statistics
        items={stats}
        id="chiffres-presse"
        eyebrow="Dans la presse"
        title="Le festival vu par les médias"
        description="Les chiffres relayés par la presse ivoirienne, avec leur source."
        tone="edition"
      />

      {outlets.length > 0 && (
        <Section
          tone="white"
          spacing="md"
          id="medias"
          aria-labelledby="medias-title"
        >
          <SectionHeading
            id="medias-title"
            eyebrow="Ils en ont parlé"
            title="Les médias qui suivent le festival"
            align="center"
          />
          <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
            {outlets.map(({ outlet, count, years }) => (
              <li
                key={outlet}
                className="flex items-center gap-3 border border-border bg-card px-5 py-2.5"
              >
                <span className="font-display text-lg">{outlet}</span>
                <span className="text-xs text-muted-foreground">
                  {count} article{count > 1 ? "s" : ""}
                  {years.length > 0 &&
                    ` · ${years.length > 1 ? `${years[0]}–${years.at(-1)}` : years[0]}`}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {reviews.length > 0 && (
        <Section
          tone="sand"
          id="revue-de-presse"
          aria-labelledby="revue-de-presse-title"
        >
          <SectionHeading
            id="revue-de-presse-title"
            eyebrow="Revue de presse"
            title="Ils parlent du festival"
            description="Ce que les médias ont retenu de chaque édition, avec les articles d'origine."
          />
          <PressEditionReviews reviews={reviews} />
        </Section>
      )}

      <PressKit
        documents={documents}
        accreditation={{
          description:
            "Journalistes, photographes et vidéastes : adressez votre demande d'accréditation au comité d'organisation en précisant votre média et la couverture envisagée.",
          link: {
            label: "Demander une accréditation",
            href: "/contact?objet=presse",
          },
        }}
      />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: TITLE, path: PATH },
        ])}
      />
    </>
  );
}
