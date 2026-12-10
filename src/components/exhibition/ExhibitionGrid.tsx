import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { MediaImage } from "@/components/common/MediaImage";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Badge } from "@/components/ui/badge";
import type { Artisan, Exhibition, MotifVariant, SectionTone, Village } from "@/types";

/** Élément affichable dans la grille (exposition, artisan ou village). */
export interface ShowcaseItem {
  id: string;
  title: string;
  label: string;
  description?: string;
  image?: Exhibition["cover"];
  motif?: MotifVariant;
}

const EXHIBITION_LABELS: Record<Exhibition["category"], string> = {
  photographie: "Photographie",
  sculpture: "Sculpture",
  peinture: "Peinture",
  masques: "Masques",
  artisanat: "Artisanat",
  patrimoine: "Patrimoine",
  autre: "Exposition",
};
const CRAFT_LABELS: Record<Artisan["craft"], string> = {
  sculpture: "Sculpture",
  tissage: "Tissage",
  poterie: "Poterie",
  vannerie: "Vannerie",
  forge: "Forge",
  bijoux: "Bijoux",
  autre: "Artisanat",
};
const VILLAGE_LABELS: Record<Village["kind"], string> = {
  festival: "Village",
  artisanal: "Artisanat",
  gastronomique: "Gastronomie",
  culturel: "Culture",
  enfants: "Jeunesse",
  autre: "Espace",
};

/* Adaptateurs : convertissent chaque type métier en carte générique. */
export const fromExhibition = (e: Exhibition): ShowcaseItem => ({
  id: e.id, title: e.title, label: EXHIBITION_LABELS[e.category], description: e.description?.[0], image: e.cover, motif: "losanges",
});
export const fromArtisan = (a: Artisan): ShowcaseItem => ({
  id: a.id, title: a.name, label: CRAFT_LABELS[a.craft], description: a.description ?? a.origin, image: a.photo, motif: "tissage",
});
export const fromVillage = (v: Village): ShowcaseItem => ({
  id: v.id, title: v.name, label: VILLAGE_LABELS[v.kind], description: v.description, image: v.cover, motif: "points",
});

export interface ExhibitionGridProps {
  items: ShowcaseItem[];
  title: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  tone?: SectionTone;
  emptyMessage?: string | false;
  hidden?: boolean;
  id?: string;
}

/** Grille d'expositions, d'artisans ou de villages. */
export function ExhibitionGrid({ items, title, eyebrow, description, action, tone = "light", emptyMessage = "Contenu à venir.", hidden, id = "expositions" }: ExhibitionGridProps) {
  if (items.length === 0 && emptyMessage === false) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} action={action} />
      {items.length === 0 ? (
        <EmptyState icon="solar:gallery-wide-linear" title={emptyMessage || ""} />
      ) : (
        <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <RevealItem as="li" key={item.id}>
              <article className="group h-full overflow-hidden rounded-2xl bg-card shadow-soft">
                <MediaImage
                  image={item.image}
                  ratio="4/3"
                  imageClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                  fallback={{ motif: item.motif }}
                />
                <div className="p-6">
                  <Badge variant="gold">
                    <Icon icon="solar:star-shine-linear" aria-hidden />
                    {item.label}
                  </Badge>
                  <h3 className="mt-3 font-display text-xl">{item.title}</h3>
                  {item.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </Section>
  );
}
