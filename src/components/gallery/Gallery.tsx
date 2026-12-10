"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

export interface GalleryProps {
  items: GalleryItem[];
  /** Nombre maximal d'images affichées dans la grille. */
  limit?: number;
  className?: string;
}

/**
 * Grille photo en mosaïque + visionneuse plein écran accessible
 * (Échap pour fermer, flèches ←/→ pour naviguer, focus piégé dans la visionneuse).
 */
export function Gallery({ items, limit, className }: GalleryProps) {
  const visible = limit ? items.slice(0, limit) : items;
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : visible[index];
  /* À la fermeture, le focus revient sur la vignette de la dernière image affichée. */
  const thumbnails = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndex = useRef(0);
  useEffect(() => {
    if (index !== null) lastIndex.current = index;
  }, [index]);

  const go = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length)),
    [visible.length],
  );

  if (visible.length === 0) return null;

  return (
    <>
      <ul className={cn("columns-2 gap-3 md:columns-3 md:gap-4 [&>li]:mb-3 md:[&>li]:mb-4", className)}>
        {visible.map((item, i) => (
          <li key={item.id} className="break-inside-avoid">
            <button
              ref={(node) => {
                thumbnails.current[i] = node;
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-xl bg-kola-800"
              aria-label={`Agrandir : ${item.caption ?? item.image.alt}`}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width ?? 800}
                height={item.image.height ?? 600}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
              />
              <span aria-hidden className="absolute inset-0 flex items-end bg-gradient-to-t from-kola-950/70 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Icon icon="solar:magnifer-zoom-in-linear" className="size-6 text-white" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={index !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent
          className="max-w-[min(92vw,80rem)] border-none bg-kola-950 p-0 text-kola-50 sm:max-w-[min(92vw,80rem)] [&>button]:top-3 [&>button]:right-3 [&>button]:z-10 [&>button]:rounded-full [&>button]:bg-black/50 [&>button]:p-1.5 [&>button]:text-white"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            thumbnails.current[lastIndex.current]?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
        >
          {current && (
            <figure>
              <DialogTitle className="sr-only">{current.caption ?? current.image.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                Image {index! + 1} sur {visible.length}. Utilisez les flèches gauche et droite pour naviguer.
              </DialogDescription>
              <div className="relative h-[75svh] w-full">
                <Image src={current.image.src} alt={current.image.alt} fill sizes="92vw" className="object-contain" />
              </div>
              <figcaption className="flex items-center justify-between gap-4 p-4 text-sm">
                <span>
                  {current.caption ?? current.image.alt}
                  {current.image.credit && <span className="text-kola-300"> · © {current.image.credit}</span>}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label="Image précédente" className="rounded-full p-2 hover:bg-white/10">
                    <Icon icon="solar:alt-arrow-left-linear" aria-hidden className="size-5" />
                  </button>
                  <span className="tabular-nums text-kola-300">
                    {index! + 1} / {visible.length}
                  </span>
                  <button type="button" onClick={() => go(1)} aria-label="Image suivante" className="rounded-full p-2 hover:bg-white/10">
                    <Icon icon="solar:alt-arrow-right-linear" aria-hidden className="size-5" />
                  </button>
                </span>
              </figcaption>
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
