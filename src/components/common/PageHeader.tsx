import type { ReactNode } from "react";
import type { ImageAsset, MotifVariant } from "@/types";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { MediaImage } from "./MediaImage";
import { MotifPattern } from "./Motif";
import { Mountains } from "./Mountains";

interface PageHeaderProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  image?: ImageAsset;
  motif?: MotifVariant;
  /** Couleur des montagnes du bas : celle du fond de la section suivante (classe `text-*`). */
  mountainsClassName?: string;
  /** Contenu supplémentaire sous le chapeau (boutons, méta). */
  children?: ReactNode;
  className?: string;
}

/** En-tête des pages intérieures : fond sombre, image optionnelle, fil d'Ariane, H1. */
export function PageHeader({
  title,
  eyebrow,
  description,
  breadcrumbs,
  image,
  motif = "losanges",
  children,
  mountainsClassName = "text-kola-50",
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("tone-dark relative isolate overflow-hidden bg-background pt-32 text-foreground md:pt-40", className)}>
      {image && (
        <>
          <MediaImage image={image} fill priority quality={90} sizes="100vw" className="-z-20" />
          <div aria-hidden className="scrim-text absolute inset-0 -z-10" />
        </>
      )}
      {!image && <MotifPattern variant={motif} fade="radial" className="-z-10 opacity-[0.07]" />}
      <Container className={cn("relative pb-20 md:pb-28", image && "text-on-photo")}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
        {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
        <h1 className="max-w-4xl text-display-xl font-medium">{title}</h1>
        {description && <p className="mt-6 max-w-2xl text-lead text-muted-foreground">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
      <Mountains className={cn("absolute inset-x-0 bottom-0 h-16 md:h-24", mountainsClassName)} />
    </header>
  );
}
