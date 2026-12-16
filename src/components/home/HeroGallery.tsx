"use client";

import { useEffect, useState } from "react";
import { MediaImage } from "@/components/common/MediaImage";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

interface HeroGalleryProps {
  images: ImageAsset[];
  /** Durée d'affichage de chaque photo (ms). */
  interval?: number;
  className?: string;
}

/**
 * Grande photo portrait du hero + colonne de vignettes cliquables (desktop).
 * Défilement automatique, arrêté si l'utilisateur réduit les animations.
 */
export function HeroGallery({ images, interval = 6000, className }: HeroGalleryProps) {
  const [active, setActive] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval, active]);

  if (count === 0) return null;

  return (
    <div className={cn("relative flex items-center gap-6", className)}>
      <div className="relative aspect-[3/4] w-full max-w-[26rem] shadow-[0_40px_80px_-40px_rgb(2_51_31/0.6)]">
        {images.map((image, index) => (
          <div
            key={image.src}
            className={cn("absolute inset-0 transition-opacity duration-[1200ms]", index === active ? "opacity-100" : "opacity-0")}
            aria-hidden={index !== active}
          >
            <MediaImage image={image} fill priority={index === 0} quality={90} sizes="(min-width: 1024px) 30vw, 90vw" />
          </div>
        ))}
        <p aria-hidden className="absolute -bottom-7 left-0 font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
          {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>
      </div>

      {count > 1 && (
        <ul className="ml-auto hidden flex-col gap-5 lg:flex" aria-label="Choisir une photo">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Photo ${index + 1} : ${image.alt}`}
                aria-pressed={index === active}
                className={cn(
                  "relative block h-24 w-20 overflow-hidden bg-card p-1 shadow-[0_12px_24px_-16px_rgb(0_0_0/0.5)] transition-transform duration-300",
                  index === active ? "scale-105 ring-1 ring-laterite-400" : "opacity-80 hover:opacity-100",
                )}
              >
                <span className="relative block h-full w-full">
                  <MediaImage image={image} fill sizes="80px" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
