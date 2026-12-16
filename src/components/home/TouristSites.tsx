import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Link, MotifVariant, SectionTone, TouristSite } from "@/types";

const KIND_LABELS: Record<TouristSite["kind"], { label: string; motif: MotifVariant; icon: string }> = {
  montagne: { label: "Montagne", motif: "montagnes", icon: "solar:mountains-linear" },
  cascade: { label: "Cascade", motif: "points", icon: "solar:waterdrops-linear" },
  foret: { label: "Forêt", motif: "tissage", icon: "solar:leaf-linear" },
  pont: { label: "Patrimoine", motif: "losanges", icon: "solar:route-linear" },
  village: { label: "Village", motif: "points", icon: "solar:home-smile-angle-linear" },
  autre: { label: "Site", motif: "losanges", icon: "solar:map-point-linear" },
};

export interface TouristSitesProps {
  sites: TouristSite[];
  eyebrow?: string;
  title: string;
  description?: string;
  link?: Link;
  limit?: number;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Sites touristiques du Tonkpi : la première carte en grand format. */
export function TouristSites({ sites, eyebrow, title, description, link, limit, tone = "sand", hidden, id = "sites-touristiques" }: TouristSitesProps) {
  const visible = limit ? sites.slice(0, limit) : sites;
  if (visible.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          link && (
            <AppLink href={link.href} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              {link.label}
              <Icon icon="solar:arrow-right-linear" aria-hidden />
            </AppLink>
          )
        }
      />
      <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((site, i) => {
          const kind = KIND_LABELS[site.kind];
          return (
            <RevealItem as="li" key={site.id} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : undefined}>
              <article className="group relative h-full min-h-64 overflow-hidden rounded-2xl">
                <MediaImage
                  image={site.image}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                  imageClassName="transition-transform duration-700 ease-premium group-hover:scale-105"
                  fallback={{ motif: kind.motif, from: "#00633c", to: "#04331f" }}
                />
                <div aria-hidden className="scrim-bottom absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-ocre-300 uppercase">
                    <Icon icon={kind.icon} aria-hidden className="size-4" />
                    {kind.label} · {site.locality}
                  </p>
                  <h3 className={i === 0 ? "mt-2 text-display-md text-kola-50" : "mt-2 font-display text-3xl leading-none text-kola-50"}>{site.name}</h3>
                  <p className="mt-2 max-w-md text-sm text-kola-200">{site.description}</p>
                </div>
              </article>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
