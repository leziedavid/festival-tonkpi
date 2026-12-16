import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  align?: "start" | "center";
  /** Préfixe « 01 », « 02 »… numéroté automatiquement dans la page. */
  numbered?: boolean;
}

/** Sur-titre : numéro de section, filet et libellé en Space Mono (ex. « 01 —— Le festival »). */
export function Eyebrow({ children, className, align = "start", numbered = false }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", className)}>
      {numbered && <span aria-hidden className="tf-counter font-bold" />}
      <span aria-hidden className="h-px w-8 shrink-0 bg-current" />
      <span>{children}</span>
    </p>
  );
}
