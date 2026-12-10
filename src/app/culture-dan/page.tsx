import { Fragment } from "react";
import { AppLink, CtaBanner, PageHeader } from "@/components/common";
import { CultureChapterHeader, CultureTopicSection } from "@/components/culture";
import { RegionIntro, TouristSites } from "@/components/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import type { MotifVariant } from "@/types";
import { getCultureChapters, getPageVisual, getRegion, getTouristSites } from "@/services";

const PATH = "/culture-dan";
const TITLE = "Culture Dan";
const DESCRIPTION =
  "Histoire, traditions, masques, danses, musique, villages, gastronomie, croyances et paysages : découvrez la culture du peuple Dan et la région du Tonkpi.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const MOTIFS: MotifVariant[] = ["losanges", "tissage", "points", "montagnes"];
const CHAPTER_MOTIFS: MotifVariant[] = ["points", "losanges", "montagnes"];

/** /culture-dan : la culture Dan en trois chapitres (un peuple, des arts vivants, une terre). */
export default async function CultureDanPage() {
  const [chapters, region, sites] = await Promise.all([getCultureChapters(), getRegion(), getTouristSites()]);

  return (
    <>
      <PageHeader
        image={await getPageVisual("culture-dan")}
        eyebrow="Patrimoine"
        title="La culture Dan"
        description="Au cœur des montagnes de l'Ouest ivoirien, le peuple Dan perpétue un patrimoine d'une richesse exceptionnelle : masques, danses, musiques, savoir-faire et traditions orales."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="losanges"
        mountainsClassName="text-foret-700"
      >
        <nav aria-label="Sommaire de la page">
          <ol className="grid gap-6 sm:grid-cols-3">
            {chapters.map((chapter, i) => (
              <li key={chapter.id}>
                <AppLink href={`#${chapter.id}`} className="font-display text-lg text-gold hover:underline">
                  {String(i + 1).padStart(2, "0")} · {chapter.title}
                </AppLink>
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  {chapter.topics.map((topic) => (
                    <li key={topic.key}>
                      <AppLink href={`#${topic.key}`} className="hover:text-foreground">
                        {topic.title}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </nav>
      </PageHeader>

      <RegionIntro region={region} eyebrow="Le territoire" title="Au cœur du pays Dan" />

      {chapters.map((chapter, c) => (
        <Fragment key={chapter.id}>
          <CultureChapterHeader
            id={chapter.id}
            index={c + 1}
            title={chapter.title}
            intro={chapter.intro}
            icon={chapter.icon}
            motif={CHAPTER_MOTIFS[c % CHAPTER_MOTIFS.length]}
          />
          {chapter.topics.map((topic, t) => (
            <Fragment key={topic.key}>
              <CultureTopicSection
                topic={topic}
                reverse={t % 2 === 1}
                tone={t % 2 === 0 ? "light" : "sand"}
                motif={MOTIFS[(c + t) % MOTIFS.length]}
              />
              {topic.key === "sites" && (
                <TouristSites sites={sites} eyebrow="Les incontournables" title={`${sites.length} sites à découvrir`} tone={t % 2 === 0 ? "sand" : "light"} />
              )}
            </Fragment>
          ))}
        </Fragment>
      ))}

      <CtaBanner
        eyebrow="Au festival"
        title="Vivez la culture Dan au Festival Tonkpi Nihidaley"
        description="Masques, danses, concerts, expositions et randonnées : le festival est la meilleure porte d'entrée vers le pays Dan."
        primary={{ label: "Voir le programme", href: "/programme" }}
        secondary={{ label: "Participer", href: "/participer" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
