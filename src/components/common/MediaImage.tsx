import Image from "next/image";
import type { ImageAsset, MotifVariant } from "@/types";
import { cn } from "@/lib/utils";
import { MotifPattern } from "./Motif";

interface MediaImageProps {
  image?: ImageAsset;
  /** Rapport largeur/hauteur du cadre, ex. « 4/3 », « 16/9 ». Ignoré avec `fill`. */
  ratio?: string;
  /** Remplit le parent (positionné) au lieu d'imposer un ratio. */
  fill?: boolean;
  sizes?: string;
  /** Image au-dessus de la ligne de flottaison (LCP) : chargement prioritaire. */
  priority?: boolean;
  /** Qualité de compression (75 par défaut, 90 pour les bannières plein écran). */
  quality?: 75 | 90;
  className?: string;
  imageClassName?: string;
  /** Visuel de remplacement en l'absence d'image. */
  fallback?: { motif?: MotifVariant; label?: string; from?: string; to?: string };
}

/**
 * Image optimisée (next/image) avec visuel de remplacement élégant :
 * tant qu'une photo n'est pas fournie, un dégradé et un motif Dan prennent sa place.
 */
export function MediaImage({
  image,
  ratio = "4/3",
  fill = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  quality,
  className,
  imageClassName,
  fallback,
}: MediaImageProps) {
  return (
    <div
      className={cn("relative overflow-hidden bg-kola-800", fill && "absolute inset-0", className)}
      style={fill ? undefined : { aspectRatio: ratio }}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={cn("object-cover", imageClassName)}
          style={image.focalPoint ? { objectPosition: image.focalPoint } : undefined}
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 flex items-end p-5"
          style={{
            background: `linear-gradient(135deg, ${fallback?.from ?? "var(--color-kola-800)"}, ${fallback?.to ?? "var(--color-kola-950)"})`,
          }}
        >
          <MotifPattern variant={fallback?.motif ?? "losanges"} fade="radial" color="#e5bb5c" className="opacity-20" />
          {fallback?.label && (
            <span className="relative font-display text-display-md text-kola-50/90">{fallback.label}</span>
          )}
        </div>
      )}
      {image?.credit && (
        <span className="absolute right-2 bottom-2 rounded bg-black/50 px-1.5 py-0.5 text-[0.625rem] text-white/80">
          © {image.credit}
        </span>
      )}
    </div>
  );
}
