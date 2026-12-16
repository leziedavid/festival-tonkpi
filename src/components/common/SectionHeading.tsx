import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

const SIZES = {
  sm: "text-display-md",
  md: "text-display-lg",
  lg: "text-display-lg",
  xl: "text-display-xl",
} as const;

export interface SectionHeadingProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  size?: keyof typeof SIZES;
  /** Niveau de titre : h1 pour l'en-tête de page, h2 par défaut. */
  as?: "h1" | "h2" | "h3";
  /** Identifiant du titre, à relier via `aria-labelledby` sur la section. */
  id?: string;
  /** Contenu placé à droite (desktop) : bouton « Voir tout », etc. */
  action?: ReactNode;
  /** Animation d'apparition ; à désactiver pour le titre principal (LCP). */
  reveal?: boolean;
  className?: string;
}

/** En-tête de section : libellé, titre, chapeau et action optionnelle. */
export function SectionHeading({
  title,
  eyebrow,
  description,
  align = "start",
  size = "lg",
  as: Heading = "h2",
  id,
  action,
  reveal = true,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  const Wrapper = reveal ? Reveal : "div";
  return (
    <Wrapper
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-14",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("flex max-w-3xl flex-col gap-4", centered && "items-center")}>
        {eyebrow && <Eyebrow align={align} numbered>{eyebrow}</Eyebrow>}
        <Heading id={id} className={cn(SIZES[size], "heading-color")}>
          {title}
        </Heading>
        {description && <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Wrapper>
  );
}
