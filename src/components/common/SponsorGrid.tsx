import Image from "next/image";
import type { ReactNode } from "react";
import type { Partner, SectionTone, Sponsor } from "@/types";
import { cn } from "@/lib/utils";
import { EmptyState } from "./EmptyState";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

type Organisation = Pick<Partner, "id" | "name" | "logo" | "website">;

/** Logo d'organisation : niveaux de gris, couleur au survol ; nom en texte si pas de logo. */
function LogoTile({ org, large }: { org: Organisation; large?: boolean }) {
  const content = org.logo ? (
    <Image
      src={org.logo.src}
      alt={org.logo.alt || org.name}
      width={org.logo.width ?? 240}
      height={org.logo.height ?? 120}
      className={cn("w-auto object-contain opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0", large ? "max-h-20" : "max-h-14")}
    />
  ) : (
    <span className="text-center font-display text-xl heading-color uppercase opacity-70 transition-opacity group-hover:opacity-100">{org.name}</span>
  );
  const tile = cn("group flex h-full items-center justify-center p-6 transition-colors duration-500 hover:bg-[var(--color-sable)] dark:hover:bg-white/5", large ? "min-h-36" : "min-h-28 md:min-h-32");
  return org.website ? (
    <a href={org.website} target="_blank" rel="noopener noreferrer" className={tile} aria-label={`${org.name} (nouvel onglet)`}>
      {content}
    </a>
  ) : (
    <div className={tile}>{content}</div>
  );
}

export interface SponsorGridProps {
  /** Groupes par niveau (voir `getSponsorsByTier`). */
  groups?: { tier: Sponsor["tier"]; label: string; sponsors: Sponsor[] }[];
  /** Partenaires sans niveau. */
  partners?: Partner[];
  title?: string;
  eyebrow?: string;
  description?: string;
  /** Action sous la grille (ex. « Devenir partenaire »). */
  action?: ReactNode;
  tone?: SectionTone;
  /** Message si aucun logo ; `false` masque la section. */
  emptyMessage?: string | false;
  hidden?: boolean;
  id?: string;
}

/** Sponsors (par niveau) et partenaires. */
export function SponsorGrid({
  groups = [],
  partners = [],
  title = "Ils soutiennent le festival",
  eyebrow = "Sponsors et partenaires",
  description,
  action,
  tone = "light",
  emptyMessage = "La liste officielle des sponsors et partenaires sera publiée prochainement.",
  hidden,
  id = "partenaires",
}: SponsorGridProps) {
  const isEmpty = groups.length === 0 && partners.length === 0;
  if (isEmpty && emptyMessage === false) return null;

  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} action={action} />
      {isEmpty ? (
        <EmptyState icon="solar:hand-shake-linear" title="Partenaires à venir" description={emptyMessage || undefined} />
      ) : (
        <div className="space-y-12">
          {groups.map((group, i) => (
            <div key={group.tier}>
              <p className="eyebrow mb-5">{group.label}</p>
              <ul className={cn("grid border-t border-l border-border", i === 0 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 md:grid-cols-4 lg:grid-cols-5")}>
                {group.sponsors.map((sponsor) => (
                  <li key={sponsor.id} className="border-r border-b border-border">
                    <LogoTile org={sponsor} large={i === 0} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {partners.length > 0 && (
            <div>
              {groups.length > 0 && <p className="eyebrow mb-5">Partenaires</p>}
              <ul className="grid grid-cols-2 border-t border-l border-border md:grid-cols-3 lg:grid-cols-5">
                {partners.map((partner) => (
                  <li key={partner.id} className="border-r border-b border-border">
                    <LogoTile org={partner} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
