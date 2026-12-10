import type { ComponentProps, ReactNode } from "react";
import type { MotifVariant, SectionTone } from "@/types";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { MotifPattern } from "./Motif";

const SPACING = {
  none: "",
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-32",
} as const;

export interface SectionProps extends Omit<ComponentProps<"section">, "children"> {
  children: ReactNode;
  /** Ambiance de fond ; les couleurs des enfants s'adaptent. */
  tone?: SectionTone;
  spacing?: keyof typeof SPACING;
  /** Largeur du conteneur interne ; `false` pour gérer la mise en page soi-même. */
  container?: "prose" | "default" | "wide" | "full" | false;
  /** Motif décoratif en arrière-plan. */
  motif?: MotifVariant;
  /** Masque la section sans la retirer du code (sections activables). */
  hidden?: boolean;
}

/**
 * Brique de base de toutes les sections du site.
 * Gère le ton, l'espacement vertical, le conteneur et un motif éventuel.
 */
export function Section({
  children,
  tone = "light",
  spacing = "md",
  container = "default",
  motif,
  hidden = false,
  className,
  ...props
}: SectionProps) {
  if (hidden) return null;
  const isDark = !["light", "sand", "white"].includes(tone);

  return (
    <section
      data-tone={tone}
      className={cn(
        `tone-${tone}`,
        "relative isolate overflow-hidden bg-background text-foreground",
        SPACING[spacing],
        className,
      )}
      {...props}
    >
      {motif && (
        <MotifPattern
          variant={motif}
          fade="radial"
          color={tone === "laterite" ? "#ffffff" : tone === "indigo" || tone === "forest" ? "#3dd68c" : isDark ? "#d4a23c" : "#072619"}
          className={cn("-z-10", isDark ? "opacity-[0.07]" : "opacity-[0.05]")}
        />
      )}
      {container ? <Container size={container}>{children}</Container> : children}
    </section>
  );
}
