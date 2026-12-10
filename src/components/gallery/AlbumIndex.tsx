import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { EditionTheme, ImageAsset, SectionTone } from "@/types";

/** Album affichable dans l'index (une entrée par édition). */
export interface AlbumIndexItem {
  id: string;
  year?: number;
  title: string;
  count: number;
  cover?: ImageAsset;
  /** Couleurs de l'édition, pour le visuel de remplacement. */
  theme?: EditionTheme;
  /** Ancre ou page de l'album ; absent tant qu'il est vide. */
  href?: string;
}

export interface AlbumIndexProps {
  albums: AlbumIndexItem[];
  title?: string;
  eyebrow?: string;
  description?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Index des albums, édition par édition ; les albums vides sont signalés « à venir ». */
export function AlbumIndex({
  albums,
  title = "Les albums",
  eyebrow = "Édition par édition",
  description,
  tone = "light",
  hidden,
  id = "albums",
}: AlbumIndexProps) {
  if (albums.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
      <RevealGroup as="ul" className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {albums.map((album) => (
          <RevealItem as="li" key={album.id}>
            <article className="group relative overflow-hidden rounded-2xl shadow-soft">
              <MediaImage
                image={album.cover}
                ratio="4/5"
                sizes="(min-width: 768px) 30vw, 50vw"
                imageClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.05]"
                fallback={{ motif: album.theme?.motif, from: album.theme?.primary, to: album.theme?.surface }}
              />
              <div aria-hidden className="scrim-bottom absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-kola-50 md:p-6">
                {album.year && <p className="font-display text-4xl leading-none md:text-5xl">{album.year}</p>}
                <h3 className="mt-2 text-sm font-semibold md:text-base">
                  {album.href ? (
                    <AppLink href={album.href} className="after:absolute after:inset-0">
                      {album.title}
                    </AppLink>
                  ) : (
                    album.title
                  )}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-kola-50/80 md:text-sm">
                  <Icon icon={album.count > 0 ? "solar:gallery-linear" : "solar:hourglass-line-linear"} aria-hidden className="size-4 text-ocre-300" />
                  {album.count > 0 ? `${album.count} photo${album.count > 1 ? "s" : ""}` : "Photos à venir"}
                </p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
