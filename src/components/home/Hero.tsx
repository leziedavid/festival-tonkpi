import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import { Countdown } from "@/components/common/Countdown";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import type { ImageAsset, Link } from "@/types";
import { HeroGallery } from "./HeroGallery";

export interface HeroProps {
  /** Titre principal (H1). Les mots de `highlight` passent en orange. */
  title: string;
  highlight?: string;
  subtitle: string;
  eyebrow?: ReactNode;
  image?: ImageAsset;
  /** Photos de la galerie du hero (prioritaires sur `image`). */
  images?: ImageAsset[];
  video?: { src: string; poster?: ImageAsset };
  countdown?: { target?: string; caption?: string };
  primaryCta?: Link;
  secondaryCta?: Link;
  /** Informations clés sous les boutons (édition, lieu...). */
  meta?: { icon: string; label: string }[];
}

/**
 * Hero coupé en deux : aplat vert à gauche (titre, chapeau, boutons, compte à rebours),
 * fond crème à droite avec une grande photo portrait et ses vignettes.
 * Le H1 n'est pas animé pour préserver le LCP.
 */
export function Hero({ title, highlight, subtitle, eyebrow, image, images, countdown, primaryCta, secondaryCta, meta = [] }: HeroProps) {
  const parts = highlight ? title.split(highlight) : [title];
  const photos = images && images.length > 0 ? images : image ? [image] : [];

  return (
    <section data-hero="split" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-background lg:h-screen lg:min-h-[44rem]">
      <div aria-hidden className="tf-panel absolute inset-x-0 top-0 -z-10 h-[var(--hero-panel-h,100%)] bg-brand lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[61%]" />

      <Container size="wide" className="grid h-full items-center gap-14 pt-32 pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pt-24 lg:pb-10">
        <div className="tone-dark flex flex-col text-white [background:none]">
          {eyebrow && <Reveal className="mb-6 text-white/70 [&_.eyebrow]:text-white/70">{eyebrow}</Reveal>}
          <h1 id="hero-title" className="max-w-[12ch] text-display-2xl text-white">
            {parts.length === 2 ? (
              <>
                {parts[0]}
                <span className="text-laterite-400">{highlight}</span>
                {parts[1]}
              </>
            ) : (
              title
            )}
          </h1>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md font-mono text-[12px] leading-[1.75] tracking-[0.04em] text-white/80 uppercase">{subtitle}</p>
          </Reveal>

          {(primaryCta || secondaryCta) && (
            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-4">
              {primaryCta && (
                <Button asChild variant="light" className="p-0">
                  <AppLink href={primaryCta.href}>
                    <span className="px-4 py-2.5">{primaryCta.label}</span>
                    <span className="flex items-center bg-laterite-400 px-3 text-white">
                      <Icon icon="solar:double-alt-arrow-right-linear" aria-hidden />
                    </span>
                  </AppLink>
                </Button>
              )}
              {secondaryCta && (
                <Button asChild variant="glass">
                  <AppLink href={secondaryCta.href}>
                    {secondaryCta.label}
                    <Icon icon="solar:arrow-right-linear" aria-hidden className="transition-transform group-hover/button:translate-x-1" />
                  </AppLink>
                </Button>
              )}
            </Reveal>
          )}

          {countdown && (
            <Reveal delay={0.3} className="mt-12">
              <Countdown target={countdown.target} caption={countdown.caption} size="md" />
            </Reveal>
          )}

          {meta.length > 0 && (
            <Reveal delay={0.4}>
              <ul className="mt-8 flex flex-col gap-2 font-mono text-[11px] tracking-[0.08em] text-white/75 uppercase">
                {meta.map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <Icon icon={item.icon} aria-hidden className="size-4 text-laterite-400" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        {photos.length > 0 && (
          <Reveal delay={0.15} className="relative pb-8 lg:pb-0">
            <HeroGallery images={photos} />
          </Reveal>
        )}
      </Container>
    </section>
  );
}
