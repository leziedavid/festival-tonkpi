"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CountdownProps {
  /** Date et heure cibles ISO 8601 (ex. « 2027-02-12T18:00:00Z »). Absente : « Dates à annoncer ». */
  target?: string;
  /** Texte lisible par les lecteurs d'écran et affiché sous le compteur, ex. « Ouverture le 12 février ». */
  caption?: string;
  /** Message quand l'échéance est passée. */
  endedLabel?: string;
  pendingLabel?: string;
  className?: string;
  size?: "md" | "lg";
}

const UNITS = [
  { key: "days", label: "Jours", short: "j" },
  { key: "hours", label: "Heures", short: "h" },
  { key: "minutes", label: "Minutes", short: "min" },
  { key: "seconds", label: "Secondes", short: "s" },
] as const;

type Remaining = Record<(typeof UNITS)[number]["key"], number>;

function remainingUntil(target: number): Remaining | null {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

/**
 * Compte à rebours avant l'événement.
 * L'heure est lue uniquement dans un effet (compatible Cache Components et SSR) :
 * le premier rendu affiche des tirets, puis le décompte démarre côté client.
 */
export function Countdown({
  target,
  caption,
  endedLabel = "Le festival a commencé !",
  pendingLabel = "Dates à annoncer",
  className,
  size = "lg",
}: CountdownProps) {
  const [remaining, setRemaining] = useState<Remaining | null | undefined>(undefined);

  useEffect(() => {
    if (!target) return;
    const time = new Date(target).getTime();
    const update = () => setRemaining(remainingUntil(time));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!target) {
    return (
      <div className={cn("inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm backdrop-blur-md", className)}>
        <span className="size-2 rounded-full bg-ocre-400 motion-safe:animate-pulse" aria-hidden />
        {pendingLabel}
      </div>
    );
  }

  if (remaining === null) {
    return <p className={cn("font-display text-display-sm text-ocre-300", className)}>{endedLabel}</p>;
  }

  return (
    <div className={className}>
      <div role="timer" aria-label={caption ?? "Compte à rebours avant le festival"} className="flex gap-2 sm:gap-3">
        {UNITS.map((unit) => {
          const value = remaining?.[unit.key];
          return (
            <div
              key={unit.key}
              aria-hidden
              className={cn(
                "flex flex-col items-center rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md",
                size === "lg" ? "min-w-[4.25rem] px-3 py-3 sm:min-w-[5.5rem] sm:py-4" : "min-w-14 px-2 py-2",
              )}
            >
              <span className={cn("font-display tabular-nums leading-none", size === "lg" ? "text-3xl sm:text-5xl" : "text-2xl")}>
                {value === undefined ? "--" : String(value).padStart(2, "0")}
              </span>
              <span className="mt-1.5 text-[0.625rem] font-semibold tracking-[0.2em] text-kola-300 uppercase">{unit.label}</span>
            </div>
          );
        })}
      </div>
      {caption && <p className="mt-3 text-sm text-kola-300">{caption}</p>}
    </div>
  );
}
