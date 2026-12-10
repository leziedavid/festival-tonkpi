import { Icon } from "@iconify/react";
import type { Link } from "@/types";
import { Button } from "@/components/ui/button";
import { AppLink } from "./AppLink";
import { Container } from "./Container";
import { MotifPattern } from "./Motif";
import { Reveal } from "./Reveal";

export interface CtaBannerProps {
  title: string;
  description?: string;
  eyebrow?: string;
  primary: Link;
  secondary?: Link;
  hidden?: boolean;
}

/** Grand appel à l'action en fin de page, sur fond latérite. */
export function CtaBanner({ title, description, eyebrow, primary, secondary, hidden }: CtaBannerProps) {
  if (hidden) return null;
  return (
    <section className="py-16 md:py-24" aria-label={title}>
      <Container>
        <Reveal preset="scaleIn" className="tone-laterite relative isolate overflow-hidden rounded-[2rem] bg-background px-6 py-14 text-center text-foreground md:px-16 md:py-20">
          <MotifPattern variant="losanges" fade="radial" color="#072619" className="-z-10 opacity-[0.08]" />
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h2 className="mx-auto max-w-3xl text-display-lg font-medium">{title}</h2>
          {description && <p className="mx-auto mt-5 max-w-2xl text-lead text-muted-foreground">{description}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild variant="light" size="xl">
              <AppLink href={primary.href}>
                {primary.label}
                <Icon icon="solar:arrow-right-linear" aria-hidden className="transition-transform group-hover/button:translate-x-1" />
              </AppLink>
            </Button>
            {secondary && (
              <Button asChild variant="outline" size="xl">
                <AppLink href={secondary.href}>{secondary.label}</AppLink>
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
