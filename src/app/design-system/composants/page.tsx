import { OrdinalText } from "@/components/common/OrdinalText";
import { BusinessForum } from "@/components/business";
import { Container, Contact, Countdown, CtaBanner, FAQ, Section, SectionHeading, SponsorGrid, Statistics, Testimonials } from "@/components/common";
import { EditionCard, EditionHero, EditionPager } from "@/components/edition";
import { ExhibitionGrid, fromExhibition, fromVillage } from "@/components/exhibition";
import { GallerySection, VideoGallery } from "@/components/gallery";
import { Hero } from "@/components/home";
import { ArticleList, PressList } from "@/components/presse";
import { Programme } from "@/components/programme";
import { GuestGrid } from "@/components/speaker";
import { Timeline } from "@/components/timeline";
import { buildMetadata } from "@/lib/seo";
import { editionLabel } from "@/lib/format";
import {
  getBusinessForums,
  getContactSubjects,
  getCurrentEdition,
  getEditionDetails,
  getEditionSummaries,
  getExhibitions,
  getFaq,
  getFestival,
  getFestivalStatistics,
  getInvestmentSectors,
  getNews,
  getPressArticles,
  getProgramme,
  getSessionCategories,
  getSpeakers,
  getSponsorsByTier,
  getTestimonials,
  getTimeline,
  getVideos,
  getVillages,
} from "@/services";

export const metadata = buildMetadata({
  title: "Bibliothèque de composants",
  description: "Vitrine interne des composants du site du Festival Tonkpi Nihidaley.",
  path: "/design-system/composants",
  noIndex: true,
});

/**
 * Vitrine interne : chaque composant rendu avec les vraies données des services,
 * y compris les états vides (« à venir », « à documenter »).
 */
export default async function ComponentsShowcasePage() {
  const [festival, current, summaries, timeline, stats, programme, categories, speakers, news, press, forums, sectors, exhibitions, villages, faq, testimonials, sponsorGroups, videos, edition2017] =
    await Promise.all([
      getFestival(),
      getCurrentEdition(),
      getEditionSummaries(),
      getTimeline(),
      getFestivalStatistics(),
      getProgramme(),
      getSessionCategories(),
      getSpeakers(),
      getNews(),
      getPressArticles(),
      getBusinessForums(),
      getInvestmentSectors(),
      getExhibitions(),
      getVillages(),
      getFaq(),
      getTestimonials(),
      getSponsorsByTier(),
      getVideos(),
      getEditionDetails("2017"),
    ]);
  const contactSubjects = await getContactSubjects();

  return (
    <>
      <Hero
        eyebrow={<p className="eyebrow"><OrdinalText text={editionLabel(current.number)} /> · {current.year}</p>}
        title={festival.name}
        highlight="Nihidaley"
        subtitle={festival.tagline}
        countdown={{ target: current.dates?.start }}
        primaryCta={{ label: "Participer", href: "/participer" }}
        secondaryCta={{ label: "Découvrir le festival", href: "/le-festival" }}
        meta={[
          { icon: "solar:map-point-linear", label: `${festival.location.city}, ${festival.location.region}` },
          { icon: "solar:star-shine-linear", label: current.theme ?? "" },
        ]}
      />

      <Section tone="dark" spacing="sm" aria-label="Compte à rebours, exemple">
        <p className="eyebrow mb-4">Countdown · exemple avec une date fictive</p>
        <Countdown target="2027-02-01T09:00:00Z" caption="Exemple : ouverture le 1er février 2027 à 9 h" />
      </Section>

      <Statistics items={stats} />
      <Timeline entries={timeline} />

      <Section aria-labelledby="ds-editions-title">
        <SectionHeading id="ds-editions-title" eyebrow="EditionCard" title="Les éditions" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {summaries.map((edition) => (
            <li key={edition.id}>
              <EditionCard edition={edition} />
            </li>
          ))}
        </ul>
      </Section>

      {edition2017 && (
        <>
          <EditionHero edition={edition2017} breadcrumbs={[{ name: "Les Éditions", path: "/editions" }, { name: "2017", path: "/editions/2017" }]} />
          <EditionPager previous={edition2017.previous} next={edition2017.next} />
        </>
      )}

      <Programme days={programme} categories={categories} title="Programme 2026" />
      <GuestGrid speakers={speakers} />
      <BusinessForum forum={forums[0]} sectors={sectors} />
      <ExhibitionGrid items={exhibitions.map(fromExhibition)} title="Les expositions" eyebrow="Arts visuels" />
      <ExhibitionGrid items={villages.map(fromVillage)} title="Les villages du festival" eyebrow="Espaces" tone="sand" id="villages" />
      <ArticleList articles={news} />

      <Section tone="sand" aria-labelledby="ds-press-title">
        <SectionHeading id="ds-press-title" eyebrow="PressList" title="Revue de presse" />
        <PressList articles={press} />
      </Section>

      <GallerySection items={[]} />
      <Section aria-label="Vidéos">
        <VideoGallery videos={videos} />
        {videos.length === 0 && <p className="text-sm text-muted-foreground">VideoGallery : aucune vidéo, le composant ne rend rien.</p>}
      </Section>
      <SponsorGrid groups={sponsorGroups} />
      <Testimonials items={testimonials} />
      <FAQ items={faq} />

      <Section aria-labelledby="ds-contact-title">
        <SectionHeading id="ds-contact-title" eyebrow="Contact" title="Écrire au comité" />
        <Contact channels={festival.contacts} subjects={contactSubjects} />
      </Section>

      <CtaBanner
        eyebrow="Rejoignez-nous"
        title="Vivez la culture Dan au cœur des montagnes de Man"
        description="Visiteur, artisan, partenaire ou investisseur : le Tonkpi vous attend."
        primary={{ label: "Participer", href: "/participer" }}
        secondary={{ label: "Nous contacter", href: "/contact" }}
      />
      <Container className="pb-10" />
    </>
  );
}
