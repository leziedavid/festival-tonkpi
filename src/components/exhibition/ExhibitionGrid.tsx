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
  /** Nom d'icône Solar du badge. */
  icon?: string;
  /** Années de présence au festival. */
  years?: number[];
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
  icon: "solar:gallery-wide-linear", years: e.editionYears,
});
export const fromArtisan = (a: Artisan): ShowcaseItem => ({
  id: a.id, title: a.name, label: CRAFT_LABELS[a.craft], description: a.description ?? a.origin, image: a.photo, motif: "tissage",
  icon: "solar:pallete-2-linear", years: a.editionYears,
});
export const fromVillage = (v: Village): ShowcaseItem => ({
  id: v.id, title: v.name, label: VILLAGE_LABELS[v.kind], description: v.description, image: v.cover, motif: "points",
  icon: "solar:home-smile-angle-linear", years: v.editionYears,
});

export interface ExhibitionGridProps {
  items: ShowcaseItem[];
  title: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  tone?: SectionTone;
  emptyMessage?: string | false;
  /** Bouton affiché dans l'état vide (« Devenir exposant »). */
  emptyAction?: ReactNode;
  hidden?: boolean;
  id?: string;
}

/** Grille d'expositions, d'artisans ou de villages. */
export function ExhibitionGrid({ items, title, eyebrow, description, action, tone = "light", emptyMessage = "Contenu à venir.", emptyAction, hidden, id = "expositions" }: ExhibitionGridProps) {
  if (items.length === 0 && emptyMessage === false) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} action={action} />
      {items.length === 0 ? (
        <EmptyState icon="solar:gallery-wide-linear" title={emptyMessage || ""} action={emptyAction} />
      ) : (
        <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <RevealItem as="li" key={item.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-soft">
                <MediaImage
                  image={item.image}
                  ratio="4/3"
                  imageClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                  fallback={{ motif: item.motif }}
                />
                <div className="flex flex-1 flex-col p-6">
                  <Badge variant="gold" className="self-start">
                    <Icon icon={item.icon ?? "solar:star-shine-linear"} aria-hidden />
                    {item.label}
                  </Badge>
                  <h3 className="mt-3 font-display text-[1.75rem] leading-none">{item.title}</h3>
                  {item.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
                  {item.years && item.years.length > 0 && (
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      <Icon icon="solar:calendar-linear" aria-hidden className="size-3.5 text-gold" />
                      {item.years.length > 1 ? "Éditions" : "Édition"} {item.years.join(", ")}
                    </p>
                  )}
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </Section>
  );
}
