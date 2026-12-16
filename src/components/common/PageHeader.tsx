import type { ReactNode } from "react";
import type { ImageAsset, MotifVariant } from "@/types";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { Container } from "./Container";
import { MediaImage } from "./MediaImage";

interface PageHeaderProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  image?: ImageAsset;
  /** Conservé pour compatibilité (les bannières n'affichent plus de motif). */
  motif?: MotifVariant;
  /** Conservé pour compatibilité (plus de montagnes sous les bannières). */
  mountainsClassName?: string;
  /** Grand mot en filigrane ; par défaut le titre s'il est textuel. */
  watermark?: string;
  /** Contenu supplémentaire sous le chapeau (boutons, méta). */
  children?: ReactNode;
  className?: string;
}

/**
 * En-tête des pages intérieures : bandeau vert sous l'en-tête crème, sur-titre à filet,
 * titre géant et grand mot en filigrane. Avec une image : bandeau coupé (texte à gauche, photo à droite).
 */
export function PageHeader({ title, eyebrow, description, breadcrumbs, image, watermark, children, className }: PageHeaderProps) {
  const mark = watermark ?? (typeof title === "string" ? title.split(" ").at(-1) : undefined);
  return (
    <header className={cn("tone-dark relative isolate mt-[4.25rem] overflow-hidden bg-background text-foreground md:mt-[5.25rem]", className)}>
      {mark && (
        <span
          aria-hidden
          className="pointer-events-none absolute right-0 -bottom-[0.18em] -z-10 font-display text-[clamp(7rem,22vw,20rem)] leading-none whitespace-nowrap text-white/[0.07] uppercase select-none"
        >
          {mark}
        </span>
      )}
      <div className={cn("grid", image && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]")}>
        <Container className={cn("relative py-16 md:py-24", image && "lg:mr-0 lg:max-w-[40rem] lg:pr-12")}>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
          {eyebrow && (
            <p className="eyebrow mb-6 flex items-center gap-3 text-white/70">
              <span aria-hidden className="h-px w-8 bg-current" />
              <span>{eyebrow}</span>
            </p>
          )}
          <h1 className="max-w-4xl text-display-xl text-white">{title}</h1>
          {description && (
            <p className="mt-7 max-w-2xl font-mono text-[12px] leading-[1.8] tracking-[0.04em] text-white/80 uppercase">{description}</p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </Container>
        {image && (
          <div className="relative min-h-64 lg:min-h-full">
            <MediaImage image={image} fill priority quality={90} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        )}
      </div>
    </header>
  );
}
