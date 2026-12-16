import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Edition, SectionTone } from "@/types";

export interface EditionOverviewProps {
  edition: Pick<Edition, "year" | "summary" | "presentation" | "vision" | "objectives" | "activities" | "status">;
  title?: string;
  eyebrow?: string;
  /** Lien affiché quand la fiche est incomplète (« transmettre des archives »). */
  contributeHref?: string;
  tone?: SectionTone;
  hidden?: boolean;
}

/** Présentation d'une édition : texte, vision, objectifs et activités (seuls les champs renseignés s'affichent). */
export function EditionOverview({
  edition,
  title = "Présentation",
  eyebrow = `Édition ${edition.year}`,
  contributeHref = "/contact?objet=archives",
  tone = "light",
  hidden,
}: EditionOverviewProps) {
  const paragraphs = edition.presentation?.length ? edition.presentation : [edition.summary];
  const incomplete = edition.status !== "verified";

  return (
    <Section tone={tone} hidden={hidden} id="presentation" aria-labelledby="presentation-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
          <SectionHeading id="presentation-title" eyebrow={eyebrow} title={title} className="mb-6 md:mb-8" />
          <Reveal className="space-y-4 text-lead text-muted-foreground">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          {edition.vision && (
            <Reveal className="mt-10 rounded-2xl border-l-4 border-gold bg-card p-6 shadow-soft md:p-8">
              <p className="eyebrow text-gold">La vision</p>
              <p className="mt-3 text-xl leading-snug font-light md:text-2xl">{edition.vision}</p>
            </Reveal>
          )}

          {incomplete && (
            <div className="mt-10 flex gap-4 rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
              <Icon icon="solar:archive-linear" aria-hidden className="mt-0.5 size-6 shrink-0 text-gold" />
              <p>
                Cette fiche est en cours de documentation : seules les informations confirmées sont publiées.
                Vous détenez des photos, articles ou archives de cette édition ?{" "}
                <AppLink href={contributeHref} className="font-semibold text-primary underline-offset-4 hover:underline">
                  Transmettez-les au comité
                </AppLink>
                .
              </p>
            </div>
          )}
        </div>

        {(edition.objectives.length > 0 || edition.activities.length > 0) && (
          <div className="space-y-10 lg:col-span-5">
            <ItemList title="Objectifs" icon="solar:target-linear" items={edition.objectives} />
            <ItemList title="Activités" icon="solar:star-fall-minimalistic-2-linear" items={edition.activities} variant="tags" />
          </div>
        )}
      </div>
    </Section>
  );
}

function ItemList({ title, icon, items, variant = "list" }: { title: string; icon: string; items: string[]; variant?: "list" | "tags" }) {
  if (items.length === 0) return null;
  if (variant === "tags") {
    return (
      <div>
        <h3 className="flex items-center gap-2 font-display text-[1.75rem] leading-none">
          <Icon icon={icon} aria-hidden className="size-5 text-gold" />
          {title}
        </h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item} className="rounded-none border border-border bg-card px-4 py-2 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-[1.75rem] leading-none">
        <Icon icon={icon} aria-hidden className="size-5 text-gold" />
        {title}
      </h3>
      <RevealGroup as="ul" className="mt-5 space-y-3">
        {items.map((item) => (
          <RevealItem as="li" key={item} className="flex gap-3 rounded-xl bg-card px-4 py-3 text-[0.9375rem] leading-snug shadow-soft">
            <Icon icon="solar:check-circle-linear" aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
            {item}
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
