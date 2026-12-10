import type { ReactNode } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { GalleryItem, SectionTone } from "@/types";
import { Gallery } from "./Gallery";

export interface GallerySectionProps {
  items: GalleryItem[];
  title?: string;
  eyebrow?: string;
  description?: string;
  limit?: number;
  action?: ReactNode;
  tone?: SectionTone;
  /** Message si la galerie est vide ; `false` masque la section. */
  emptyMessage?: string | false;
  hidden?: boolean;
  id?: string;
}

/** Section galerie : en-tête + mosaïque, ou message d'archives à compléter. */
export function GallerySection({
  items,
  title = "Galerie",
  eyebrow = "En images",
  description,
  limit,
  action,
  tone = "light",
  emptyMessage = "Les photos de cette édition sont en cours de collecte. Vous en avez ? Partagez-les avec le comité.",
  hidden,
  id = "galerie",
}: GallerySectionProps) {
  if (items.length === 0 && emptyMessage === false) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} action={action} />
      {items.length > 0 ? (
        <Gallery items={items} limit={limit} />
      ) : (
        <EmptyState icon="solar:camera-linear" title="Photos à venir" description={emptyMessage || undefined} />
      )}
    </Section>
  );
}
