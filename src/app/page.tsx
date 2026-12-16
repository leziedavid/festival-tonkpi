import { OrdinalText } from "@/components/common/OrdinalText";
import { Icon } from "@iconify/react";
import { Fragment, type ReactNode } from "react";
import { AppLink, CtaBanner, FAQ, SponsorGrid, Statistics, Testimonials } from "@/components/common";
import { CurrentEdition } from "@/components/edition";
import { ExhibitionGrid, fromArtisan, fromExhibition, fromVillage } from "@/components/exhibition";
import { GallerySection } from "@/components/gallery";
import { CultureHighlights, FestivalIntro, Hero, Marquee, RegionIntro, TouristSites } from "@/components/home";
import { InitiatorSection } from "@/components/initiator";
import { ArticleList } from "@/components/presse";
import { Programme } from "@/components/programme";
import { JsonLd } from "@/components/seo/JsonLd";
import { GuestGrid } from "@/components/speaker";
import { Timeline } from "@/components/timeline";
import { Button } from "@/components/ui/button";
import { editionLabel } from "@/lib/format";
import { buildMetadata, eventJsonLd, websiteJsonLd } from "@/lib/seo";
import type { HomeSectionConfig, HomeSectionKey, Link } from "@/types";
import {
  getArtisans,
  getCultureTopics,
  getCurrentEdition,
  getExhibitions,
  getFaq,
  getFestival,
  getFestivalStatistics,
  getGalleryAlbums,
  getHomeContent,
  getInitiator,
  getNews,
  getPartners,
  getProgramme,
  getRegion,
  getSessionCategories,
  getSpeakers,
  getSponsorsByTier,
  getTestimonials,
  getTimeline,
  getTouristSites,
  getVillages,
} from "@/services";

export const metadata = buildMetadata({ path: "/" });

/** Lien discret « Voir tout » placé à droite des titres de section. */
function SeeAll({ link }: { link?: Link }) {
  if (!link) return null;
  return (
    <Button asChild variant="outline">
      <AppLink href={link.href}>
        {link.label}
        <Icon icon="solar:arrow-right-linear" aria-hidden />
      </AppLink>
    </Button>
  );
}

/** Message d'état vide, ou `false` pour masquer la section (voir data/home.ts). */
const emptyBehaviour = (config: HomeSectionConfig) => (config.whenEmpty === "hide" ? false : (config.emptyMessage ?? "Contenu à venir."));

/**
 * Page d'accueil. L'ordre, l'activation et les textes des sections viennent de
 * `data/home.ts` (via les services) : la page ne fait qu'assembler les composants.
 */
export default async function HomePage() {
  const [content, festival, edition, region, topics, sites, initiator, stats, timeline, news, programme, categories, speakers, artisans, exhibitions, villages, sponsorGroups, partners, albums, testimonials, faq] =
    await Promise.all([
      getHomeContent(),
      getFestival(),
      getCurrentEdition(),
      getRegion(),
      getCultureTopics(),
      getTouristSites(),
      getInitiator(),
      getFestivalStatistics(),
      getTimeline(),
      getNews(),
      getProgramme(),
      getSessionCategories(),
      getSpeakers(),
      getArtisans(),
      getExhibitions(),
      getVillages(),
      getSponsorsByTier(),
      getPartners(),
      getGalleryAlbums(),
      getTestimonials(),
      getFaq(),
    ]);

  const featuredTopics = content.featuredCultureTopics.flatMap((key) => topics.filter((topic) => topic.key === key));
  const guests = speakers.filter((speaker) => speaker.role !== "initiateur" && speaker.editionYears.includes(edition.year));
  const photos = albums.flatMap((album) => album.items);
  const limit = <T,>(items: T[], config: HomeSectionConfig) => (config.limit ? items.slice(0, config.limit) : items);

  const sections: Record<HomeSectionKey, (config: HomeSectionConfig) => ReactNode> = {
    festival: (c) => (
      <FestivalIntro images={festival.introImages} mission={festival.mission} values={festival.values} eyebrow={c.eyebrow} title={c.title ?? festival.name} link={c.link} foundedYear={festival.foundedYear} />
    ),
    tonkpi: (c) => <RegionIntro region={region} eyebrow={c.eyebrow} title={c.title ?? region.name} link={c.link} />,
    "peuple-dan": (c) => <CultureHighlights topics={featuredTopics} eyebrow={c.eyebrow} title={c.title ?? "Le peuple Dan"} description={c.description} link={c.link} tone="white" />,
    region: (c) => <TouristSites sites={sites} eyebrow={c.eyebrow} title={c.title ?? "La région"} description={c.description} link={c.link} limit={c.limit} />,
    initiateur: (c) => <InitiatorSection initiator={initiator} eyebrow={c.eyebrow} title={c.title ?? initiator.name} link={c.link} />,
    chiffres: (c) => <Statistics items={stats} eyebrow={c.eyebrow} title={c.title} />,
    timeline: (c) => <Timeline entries={timeline} eyebrow={c.eyebrow} title={c.title} description={c.description} />,
    actualites: (c) => (
      <ArticleList articles={limit(news, c)} eyebrow={c.eyebrow} title={c.title} action={<SeeAll link={c.link} />} emptyMessage={emptyBehaviour(c)} tone="sand" />
    ),
    "edition-en-cours": (c) => (
      <CurrentEdition
        edition={edition}
        eyebrow={c.eyebrow}
        primaryLink={c.link ?? { label: "Découvrir l'édition", href: `/editions/${edition.slug}` }}
        secondaryLink={{ label: "Le programme", href: "/programme" }}
        dayCount={programme.length}
      />
    ),
    programme: (c) => (
      <Programme
        days={programme}
        categories={categories}
        eyebrow={c.eyebrow}
        title={c.title}
        description={`${editionLabel(edition.number)} · ${edition.theme ?? edition.year}`}
        footer={<SeeAll link={c.link} />}
      />
    ),
    invites: (c) => <GuestGrid speakers={limit(guests, c)} eyebrow={c.eyebrow} title={c.title} emptyMessage={emptyBehaviour(c)} />,
    artisans: (c) => <ExhibitionGrid items={limit(artisans, c).map(fromArtisan)} eyebrow={c.eyebrow} title={c.title ?? "Les artisans"} emptyMessage={emptyBehaviour(c)} id="artisans" />,
    expositions: (c) => (
      <ExhibitionGrid
        items={limit([...exhibitions.map(fromExhibition), ...villages.map(fromVillage)], c)}
        eyebrow={c.eyebrow}
        title={c.title ?? "Les expositions"}
        action={<SeeAll link={c.link} />}
        tone="white"
      />
    ),
    partenaires: (c) => (
      <SponsorGrid
        groups={sponsorGroups}
        partners={partners}
        eyebrow={c.eyebrow}
        title={c.title}
        description={sponsorGroups.length + partners.length === 0 ? c.emptyMessage : undefined}
        action={<SeeAll link={c.link} />}
        emptyMessage={c.whenEmpty === "hide" ? false : "La liste officielle sera publiée prochainement."}
      />
    ),
    galerie: (c) => <GallerySection items={photos} limit={c.limit} eyebrow={c.eyebrow} title={c.title} action={<SeeAll link={c.link} />} emptyMessage={emptyBehaviour(c)} />,
    temoignages: (c) => <Testimonials items={testimonials} eyebrow={c.eyebrow} title={c.title} />,
    faq: (c) => <FAQ items={faq} eyebrow={c.eyebrow} title={c.title} />,
    cta: () => <CtaBanner {...content.cta} />,
  };

  return (
    <>
      <Hero
        eyebrow={
          <p className="eyebrow">
            <OrdinalText text={editionLabel(edition.number)} /> · {edition.year}
          </p>
        }
        title={festival.name}
        highlight={content.hero.highlight}
        subtitle={festival.tagline}
        image={festival.heroImage}
        images={festival.heroImages}
        video={festival.heroVideo}
        countdown={{ target: edition.dates?.start }}
        primaryCta={content.hero.primaryCta}
        secondaryCta={content.hero.secondaryCta}
        meta={[
          { icon: "solar:map-point-linear", label: `${festival.location.city}, région du ${festival.location.region}` },
          ...(edition.theme ? [{ icon: "solar:star-shine-linear", label: `Thème ${edition.year} : ${edition.theme}` }] : []),
        ]}
      />
      <Marquee items={content.marquee} />

      {content.sections
        .filter((config) => config.enabled)
        .map((config) => (
          <Fragment key={config.key}>{sections[config.key](config)}</Fragment>
        ))}

      <JsonLd
        data={[
          websiteJsonLd(),
          ...(edition.dates
            ? [
                eventJsonLd({
                  name: `${festival.name} ${edition.year}`,
                  description: edition.summary,
                  startDate: edition.dates.start,
                  endDate: edition.dates.end,
                  path: `/editions/${edition.slug}`,
                  location: edition.location,
                }),
              ]
            : []),
        ]}
      />
    </>
  );
}
