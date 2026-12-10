"use client";

import { useEffect, useState } from "react";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";
import { MediaImage } from "./MediaImage";

export interface ImageSlideshowProps {
  images: ImageAsset[];
  /** Durée d'affichage de chaque image, en millisecondes. */
  interval?: number;
  sizes?: string;
  /** Charge la première image en priorité (bannière au-dessus de la ligne de flottaison). */
  priority?: boolean;
  className?: string;
}

/**
 * Diaporama d'arrière-plan : fondu enchaîné et zoom lent (effet « Ken Burns »).
 * Décoratif (aria-hidden) : les images portent leur texte alternatif mais ne sont pas annoncées.
 * Arrêté si l'utilisateur réduit les animations ou si l'onglet est masqué.
 */
export function ImageSlideshow({ images, interval = 6500, sizes = "100vw", priority = false, className }: ImageSlideshowProps) {
  const [active, setActive] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval]);

  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden", className)}>
      {images.map((image, index) => (
        <div
          key={image.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1600ms] ease-in-out",
            index === active ? "opacity-100" : "opacity-0",
          )}
        >
          <MediaImage
            image={image}
            fill
            sizes={sizes}
            priority={priority && index === 0}
            className={cn("h-full w-full", index === active && "motion-safe:animate-ken-burns")}
          />
        </div>
      ))}
    </div>
  );
}
