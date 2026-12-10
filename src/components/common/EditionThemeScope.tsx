import type { CSSProperties, ReactNode } from "react";
import type { EditionTheme } from "@/types";
import { cn } from "@/lib/utils";

interface EditionThemeScopeProps {
  theme: EditionTheme;
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}

/**
 * Applique l'identité visuelle d'une édition à tout son sous-arbre.
 * Les utilitaires `bg-edition-primary`, `text-edition-accent`, le ton
 * `edition` des sections et la variante `edition` des boutons en héritent.
 */
export function EditionThemeScope({
  theme,
  children,
  className,
  as: Tag = "div",
}: EditionThemeScopeProps) {
  const style = {
    "--edition-primary": theme.primary,
    "--edition-primary-foreground": theme.primaryForeground,
    "--edition-accent": theme.accent,
    "--edition-surface": theme.surface,
    "--edition-surface-foreground": theme.surfaceForeground,
  } as CSSProperties;

  return (
    <Tag style={style} data-motif={theme.motif} className={cn("contents", className)}>
      {children}
    </Tag>
  );
}
