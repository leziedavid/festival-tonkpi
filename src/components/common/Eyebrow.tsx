import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MotifDiamond } from "./Motif";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  align?: "start" | "center";
}

/** Libellé court placé au-dessus d'un titre (ex. « Édition 2026 »). */
export function Eyebrow({ children, className, align = "start" }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-2.5", align === "center" && "justify-center", className)}>
      <MotifDiamond className="size-2" />
      <span>{children}</span>
      {align === "center" && <MotifDiamond className="size-2" />}
    </p>
  );
}
