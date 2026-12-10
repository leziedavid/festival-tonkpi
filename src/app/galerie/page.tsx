import { CtaBanner, PageHeader, Section, SectionHeading } from "@/components/common";
import { AlbumIndex, GallerySection, VideoGallery, type AlbumIndexItem } from "@/components/gallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getEditionSummaries, getGalleryAlbums, getPageVisual, getVideos } from "@/services";

const PATH = "/galerie";
const TITLE = "Galerie";
const DESCRIPTION =
  "Photos et vidéos du Festival Tonkpi Nihidaley, édition par édition : masques, danses, concerts, expositions et paysages du Tonkpi.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /galerie : index des albums par édition, mosaïques photo et vidéos. */
export default async function GalleryPage() {
  const [albums, videos, editions] = await Promise.all([getGalleryAlbums(), getVideos(), getEditionSummaries()]);
  const themeByYear = new Map(editions.map((edition) => [edition.year, edition.identity.theme]));
  const anchor = (year?: number, id?: string) => `album-${year ?? id}`;

  const index: AlbumIndexItem[] = albums.map((album) => ({
    id: album.id,
    year: album.editionYear,
    title: album.title,
    count: album.items.length,
    cover: album.cover ?? album.items[0]?.image,
    theme: album.editionYear ? themeByYear.get(album.editionYear) : undefined,
    href: album.items.length > 0 ? `#${anchor(album.editionYear, album.id)}` : undefined,
  }));
  const filled = albums.filter((album) => album.items.length > 0);
  const photoCount = filled.reduce((total, album) => total + album.items.length, 0);

  return (
    <>
      <PageHeader
        image={await getPageVisual("galerie")}
        eyebrow="En images"
        title="La galerie du festival"
        description="Masques, danses, concerts, expositions et paysages : revivez le Festival Tonkpi Nihidaley édition après édition."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="montagnes"
      />

      <AlbumIndex
        albums={index}
        description={
          photoCount > 0
            ? `${photoCount} photo${photoCount > 1 ? "s" : ""} dans ${filled.length} album${filled.length > 1 ? "s" : ""}. Une sélection d'au plus dix images par édition.`
            : "Les photos de chaque édition sont en cours de collecte : chaque album s'ouvrira dès ses premières images."
        }
      />

      {filled.map((album, i) => (
        <GallerySection
          key={album.id}
          id={anchor(album.editionYear, album.id)}
          items={album.items}
          eyebrow="Album"
          title={album.title}
          tone={i % 2 === 0 ? "sand" : "light"}
          emptyMessage={false}
        />
      ))}

      {videos.length > 0 && (
        <Section tone="dark" id="videos" aria-labelledby="videos-title">
          <SectionHeading id="videos-title" eyebrow="Vidéos" title="Le festival en mouvement" />
          <VideoGallery videos={videos} />
        </Section>
      )}

      <CtaBanner
        eyebrow="Archives"
        title="Partagez vos photos du festival"
        description="Photographes, participants, médias : vos images enrichissent la mémoire officielle du festival. Les crédits sont toujours mentionnés."
        primary={{ label: "Envoyer des photos", href: "/contact?objet=archives" }}
        secondary={{ label: "Les éditions", href: "/editions" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
