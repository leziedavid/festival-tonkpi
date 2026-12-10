import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import { MotifPattern } from "@/components/common/Motif";
import { Mountains } from "@/components/common/Mountains";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Link, Region } from "@/types";

export interface RegionIntroProps {
  region: Region;
  eyebrow?: string;
  title: string;
  link?: Link;
  hidden?: boolean;
  id?: string;
}

/** Présentation du Tonkpi : texte, départements et silhouette des montagnes de Man. */
export function RegionIntro({ region, eyebrow, title, link, hidden, id = "tonkpi" }: RegionIntroProps) {
  if (hidden) return null;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="tone-forest relative isolate overflow-hidden bg-background pt-20 text-foreground md:pt-32">
      <MotifPattern variant="montagnes" fade="radial" color="#e5bb5c" className="-z-10 opacity-[0.07]" />
      <Container className="grid gap-12 pb-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} size="xl" className="mb-6 md:mb-8" />
          <Reveal className="space-y-4 text-lead text-muted-foreground">
            {region.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          {link && (
            <Button asChild variant="default" size="lg" className="mt-10">
              <AppLink href={link.href}>
                {link.label}
                <Icon icon="solar:arrow-right-linear" aria-hidden />
              </AppLink>
            </Button>
          )}
        </div>
        <div className="flex flex-col justify-end">
          <p className="eyebrow mb-5">{region.departments.length} départements</p>
          <RevealGroup as="ul" className="grid grid-cols-2 gap-3">
            {region.departments.map((department) => (
              <RevealItem as="li" key={department} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5">
                <Icon icon="solar:map-point-wave-linear" aria-hidden className="size-5 text-gold" />
                <span className="font-display text-lg">{department}</span>
                {department === region.capital && <span className="ml-auto text-xs text-muted-foreground">chef-lieu</span>}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
      <Mountains className="h-28 text-foret-900 md:h-48" />
    </section>
  );
}
