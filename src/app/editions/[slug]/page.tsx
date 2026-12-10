import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BusinessForum } from "@/components/business";
import {
  CtaBanner,
  Section,
  SectionHeading,
  SponsorGrid,
  Statistics,
  Testimonials,
} from "@/components/common";
import {
  EditionAwards,
  EditionChronicle,
  EditionHero,
  EditionHeroSkeleton,
  EditionPager,
  EditionReview,
  EditionSpeech,
} from "@/components/edition";
import {
  ExhibitionGrid,
  fromArtisan,
  fromExhibition,
  fromVillage,
} from "@/components/exhibition";
import { GallerySection, VideoGallery } from "@/components/gallery";
import { PressList } from "@/components/presse";
import { Programme } from "@/components/programme";
import { JsonLd } from "@/components/seo/JsonLd";
import { GuestGrid } from "@/components/speaker";
import { editionLabel } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata, eventJsonLd } from "@/lib/seo";
import {
  getCurrentEdition,
  getEditionChronicle,
  getEditionDetails,
  getEditionSlugs,
  getInvestmentSectors,
  getSessionCategories,
  getSponsorsByTier,
} from "@/services";

export async function generateStaticParams() {
  return (await getEditionSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/editions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const edition = await getEditionDetails(slug);
  if (!edition) return {};
  const label = editionLabel(edition.number);
  return buildMetadata({
    title: edition.theme
      ? `${edition.year} · ${edition.theme}`
      : `Édition ${edition.year}`,
    description: `${label} du Festival Tonkpi Nihidaley (${edition.year}). ${edition.summary}`,
    path: `/editions/${edition.slug}`,
    image: edition.identity.banner?.src,
  });
}

/**
 * Le paramètre d'URL est lu sous <Suspense> : la coquille de la route reste commune à toutes
 * les éditions (navigation instantanée). Chaque fiche est tout de même prérendue (generateStaticParams).
 */
export default function EditionPage({ params }: PageProps<"/editions/[slug]">) {
  return (
    <Suspense fallback={<EditionHeroSkeleton />}>
      <EditionContent params={params} />
    </Suspense>
  );
}

/**
 * /editions/[slug] : fiche complète d'une édition, aux couleurs de son identité.
 * Chaque section disparaît tant que ses données ne sont pas documentées : rien n'est inventé.
 */
async function EditionContent({
  params,
}: Pick<PageProps<"/editions/[slug]">, "params">) {
  const { slug } = await params;
  const edition = await getEditionDetails(slug);
  if (!edition) notFound();

  const [current, categories, sponsorGroups, sectors, chronicle] =
    await Promise.all([
      getCurrentEdition(),
      getSessionCategories(),
      getSponsorsByTier(edition.year),
      getInvestmentSectors(),
      getEditionChronicle(edition.year),
    ]);
  const isCurrent = current.id === edition.id;
  const path = `/editions/${edition.slug}`;
  const showcase = [
    ...edition.exhibitions.map(fromExhibition),
    ...edition.villages.map(fromVillage),
    ...edition.artisans.map(fromArtisan),
  ];
  const photos = edition.galleryAlbum?.items ?? [];
  const hasProgramme = edition.programme.some((day) => day.sessions.length > 0);

  return (
    <>
      <EditionHero
        edition={edition}
        breadcrumbs={[
          { name: "Les éditions", path: "/editions" },
          { name: String(edition.year), path: path },
        ]}
      />
      <EditionChronicle
        year={edition.year}
        sections={chronicle}
        hasGallery={photos.length > 0}
      />
      <EditionSpeech speech={edition.openingSpeech} />
      <Statistics
        items={edition.statistics}
        tone="edition"
        title={`${edition.year} en chiffres`}
        eyebrow="Bilan chiffré"
        hidden={edition.statistics.length === 0}
      />
      <Programme
        days={edition.programme}
        categories={categories}
        eyebrow={`Programme ${edition.year}`}
        title={isCurrent ? "Le programme" : "Ce qui s'est passé"}
        tone="white"
        hidden={!isCurrent && !hasProgramme}
      />
      <GuestGrid
        speakers={edition.guests}
        eyebrow="Invités"
        title="Invités d'honneur et intervenants"
        emptyMessage={false}
      />
      <GuestGrid
        speakers={edition.artists}
        eyebrow="Sur scène"
        title="Les artistes"
        tone="sand"
        emptyMessage={false}
        id="artistes"
      />
      <BusinessForum
        forum={edition.businessForum}
        sectors={sectors}
        hidden={!edition.businessForum}
      />
      <ExhibitionGrid
        items={showcase}
        eyebrow="Arts et espaces"
        title="Expositions, villages et artisans"
        emptyMessage={false}
      />
      <EditionAwards awards={edition.awards} />
      <SponsorGrid
        groups={sponsorGroups}
        partners={edition.partners}
        title={`Ils ont soutenu l'édition ${edition.year}`}
        emptyMessage={false}
      />
      <GallerySection
        items={photos}
        eyebrow="Galerie"
        title={`En images : ${edition.year}`}
        limit={10}
        emptyMessage={false}
      />
      {edition.videos.length > 0 && (
        <Section tone="dark" id="videos" aria-labelledby="videos-title">
          <SectionHeading
            id="videos-title"
            eyebrow="Vidéos"
            title={`Revivre l'édition ${edition.year}`}
          />
          <VideoGallery videos={edition.videos} />
        </Section>
      )}
      {edition.pressArticles.length > 0 && (
        <Section tone="sand" id="presse" aria-labelledby="presse-title">
          <SectionHeading
            id="presse-title"
            eyebrow="Revue de presse"
            title="Ils en ont parlé"
          />
          <PressList articles={edition.pressArticles} />
        </Section>
      )}
      <Testimonials items={edition.testimonials} />
      <EditionReview
        assessment={edition.assessment}
        outlook={edition.outlook}
        sources={edition.sources}
      />
      <Section
        tone="white"
        spacing="sm"
        className="pt-0"
        aria-label="Autres éditions"
      >
        <EditionPager previous={edition.previous} next={edition.next} />
      </Section>
      {isCurrent ? (
        <CtaBanner
          eyebrow={`Édition ${edition.year}`}
          title="Prenez part à la prochaine édition"
          description="Exposer, soutenir, couvrir l'événement ou simplement venir : écrivez-nous."
          primary={{ label: "Participer", href: "/participer" }}
          secondary={{ label: "Voir le programme", href: "/programme" }}
        />
      ) : (
        <CtaBanner
          eyebrow="Archives"
          title={`Vous avez vécu l'édition ${edition.year} ?`}
          description="Partagez vos photos, vidéos et souvenirs pour enrichir la mémoire du festival."
          primary={{
            label: "Transmettre des archives",
            href: "/contact?objet=archives",
          }}
          secondary={{ label: "Toutes les éditions", href: "/editions" }}
        />
      )}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Les éditions", path: "/editions" },
          { name: String(edition.year), path },
        ])}
      />
      {edition.dates && (
        <JsonLd
          data={eventJsonLd({
            name: `Festival Tonkpi Nihidaley ${edition.year}`,
            description: edition.summary,
            startDate: edition.dates.start,
            endDate: edition.dates.end,
            path,
            image: edition.identity.banner?.src,
          })}
        />
      )}
    </>
  );
}
