import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { EditionSummary, SectionTone } from "@/types";
import { EditionCard } from "./EditionCard";

export interface EditionGridProps {
  editions: EditionSummary[];
  title?: string;
  eyebrow?: string;
  description?: string;
  /** Ordre d'affichage : la plus récente d'abord par défaut. */
  order?: "newest" | "oldest";
  basePath?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Grille des éditions, chacune à ses couleurs. */
export function EditionGrid({
  editions,
  title = "Toutes les éditions",
  eyebrow = "Archives",
  description,
  order = "newest",
  basePath,
  tone = "sand",
  hidden,
  id = "toutes-les-editions",
}: EditionGridProps) {
  const sorted = [...editions].sort((a, b) => (order === "newest" ? b.year - a.year : a.year - b.year));
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
      <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((edition) => (
          <RevealItem as="li" key={edition.id}>
            <EditionCard edition={edition} basePath={basePath} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
