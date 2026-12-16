import { Icon } from "@iconify/react";
import type { Link } from "@/types";
import { Button } from "@/components/ui/button";
import { AppLink } from "./AppLink";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export interface CtaBannerProps {
  title: string;
  description?: string;
  eyebrow?: string;
  primary: Link;
  secondary?: Link;
  hidden?: boolean;
  /** Grand mot en filigrane derrière le titre. */
  watermark?: string;
}

/** Grand appel à l'action pleine largeur : aplat vert, titre géant, mot en filigrane. */
export function CtaBanner({ title, description, eyebrow, primary, secondary, hidden, watermark = "Tonkpi" }: CtaBannerProps) {
  if (hidden) return null;
  return (
    <section className="tone-dark relative isolate overflow-hidden bg-background py-28 text-foreground md:py-36" aria-label={title}>
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -bottom-10 -z-10 font-display text-[clamp(8rem,26vw,24rem)] leading-none text-white/[0.06] uppercase select-none"
      >
        {watermark}
      </span>
      <Container className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal>
          {eyebrow && (
            <p className="eyebrow mb-6 flex items-center gap-3 text-white/70">
              <span aria-hidden className="h-px w-8 bg-current" />
              {eyebrow}
            </p>
          )}
          <h2 className="text-[clamp(3rem,1.6rem+5.6vw,6rem)] leading-[0.92] text-white">{title}</h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col items-start gap-8">
          {description && <p className="font-mono text-[12px] leading-[1.8] tracking-[0.04em] text-white/80 uppercase">{description}</p>}
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="light" className="p-0">
              <AppLink href={primary.href}>
                <span className="px-4 py-2.5">{primary.label}</span>
                <span className="flex items-center bg-laterite-400 px-3 text-white">
                  <Icon icon="solar:double-alt-arrow-right-linear" aria-hidden />
                </span>
              </AppLink>
            </Button>
            {secondary && (
              <Button asChild variant="glass">
                <AppLink href={secondary.href}>
                  {secondary.label}
                  <Icon icon="solar:arrow-right-linear" aria-hidden />
                </AppLink>
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
