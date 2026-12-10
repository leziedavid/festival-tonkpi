import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import { Countdown } from "@/components/common/Countdown";
import { ImageSlideshow } from "@/components/common/ImageSlideshow";
import { MediaImage } from "@/components/common/MediaImage";
import { MotifBand, MotifPattern } from "@/components/common/Motif";
import { Mountains } from "@/components/common/Mountains";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import type { ImageAsset, Link } from "@/types";

export interface HeroProps {
  /** Titre principal (H1). Les mots entre `highlight` sont dorés. */
  title: string;
  highlight?: string;
  subtitle: string;
  eyebrow?: ReactNode;
  image?: ImageAsset;
  /** Plusieurs images : diaporama en fondu (prioritaire sur `image`). */
  images?: ImageAsset[];
  video?: { src: string; poster?: ImageAsset };
  countdown?: { target?: string; caption?: string };
  primaryCta?: Link;
  secondaryCta?: Link;
  /** Informations clés sous les boutons (édition, lieu...). */
  meta?: { icon: string; label: string }[];
}

/**
 * Bannière d'accueil immersive : image ou vidéo plein écran, crêtes de Man,
 * titre, compte à rebours et appels à l'action.
 * Le H1 n'est pas animé pour préserver le LCP.
 */
export function Hero({ title, highlight, subtitle, eyebrow, image, images, video, countdown, primaryCta, secondaryCta, meta = [] }: HeroProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <section aria-labelledby="hero-title" className="tone-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background text-foreground">
      {/* Arrière-plan */}
      <div className="absolute inset-0 -z-20">
        {video ? (
          <video
            className="h-full w-full object-cover motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={video.poster?.src}
            aria-hidden
          >
            <source src={video.src} type="video/mp4" />
          </video>
        ) : images && images.length > 1 ? (
          <ImageSlideshow images={images} priority />
        ) : (
          <MediaImage image={image ?? images?.[0]} fill priority sizes="100vw" fallback={{ motif: "losanges", from: "#33241a", to: "#120b07" }} />
        )}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-kola-950/70 via-kola-950/35 to-kola-950/90" />
      <MotifPattern variant="losanges" fade="radial" className="-z-10 opacity-[0.06]" />

      <Container size="wide" className="flex flex-1 flex-col justify-center pt-32 pb-40 md:pt-40 md:pb-48">
        {eyebrow && <Reveal className="mb-6">{eyebrow}</Reveal>}
        <h1 id="hero-title" className="max-w-5xl text-display-2xl font-medium">
          {parts.length === 2 ? (
            <>
              {parts[0]}
              <span className="text-gradient-gold italic">{highlight}</span>
              {parts[1]}
            </>
          ) : (
            title
          )}
        </h1>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lead text-kola-100/90 md:text-xl">{subtitle}</p>
        </Reveal>

        {countdown && (
          <Reveal delay={0.2} className="mt-10">
            <Countdown target={countdown.target} caption={countdown.caption} />
          </Reveal>
        )}

        {(primaryCta || secondaryCta) && (
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            {primaryCta && (
              <Button asChild variant="gold" size="xl">
                <AppLink href={primaryCta.href}>
                  <Icon icon="solar:ticket-bold" aria-hidden />
                  {primaryCta.label}
                </AppLink>
              </Button>
            )}
            {secondaryCta && (
              <Button asChild variant="glass" size="xl">
                <AppLink href={secondaryCta.href}>
                  {secondaryCta.label}
                  <Icon icon="solar:arrow-right-linear" aria-hidden className="transition-transform group-hover/button:translate-x-1" />
                </AppLink>
              </Button>
            )}
          </Reveal>
        )}

        {meta.length > 0 && (
          <Reveal delay={0.4}>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-kola-200">
              {meta.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <Icon icon={item.icon} aria-hidden className="size-4.5 text-ocre-400" />
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </Container>

      <div aria-hidden className="absolute inset-x-0 bottom-0">
        <Mountains className="h-24 text-kola-950/80 md:h-40" />
        <MotifBand height={10} />
      </div>
    </section>
  );
}
