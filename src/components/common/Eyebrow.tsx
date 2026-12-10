import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FlagStripe } from "./Motif";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  align?: "start" | "center";
}

/** Libellé court placé au-dessus d'un titre (ex. « Édition 2026 »). */
export function Eyebrow({ children, className, align = "start" }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", className)}>
      <FlagStripe className="h-[3px] w-6 shrink-0 ring-1 ring-foreground/10" />
      <span>{children}</span>
    </p>
  );
}
