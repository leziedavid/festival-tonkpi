import { useId } from "react";
import type { MotifVariant } from "@/types";
import { cn } from "@/lib/utils";

/*
 * Motifs géométriques originaux, inspirés du vocabulaire décoratif Dan
 * (losanges des tissages, lignes des montagnes de Man, scarifications en points).
 *
 * Performance : le motif est une petite tuile SVG répétée en `background-image` par le
 * navigateur. (Un grand <svg><pattern> masqué coûtait plusieurs secondes de rendu sur mobile.)
 */
const TILES: Record<MotifVariant, { size: number; svg: (color: string) => string }> = {
  losanges: {
    size: 32,
    svg: (c) => `<path d="M16 2 30 16 16 30 2 16Z" fill="none" stroke="${c}" stroke-width="1.2"/><path d="M16 10 22 16 16 22 10 16Z" fill="${c}"/>`,
  },
  montagnes: {
    size: 40,
    svg: (c) => `<path d="M0 30 10 14 20 30 30 14 40 30" fill="none" stroke="${c}" stroke-width="1.4"/><path d="M0 40 10 24 20 40 30 24 40 40" fill="none" stroke="${c}" stroke-width=".8"/>`,
  },
  points: {
    size: 20,
    svg: (c) => `<circle cx="5" cy="5" r="1.6" fill="${c}"/><circle cx="15" cy="15" r="1.6" fill="${c}"/>`,
  },
  tissage: {
    size: 24,
    svg: (c) => `<path d="M0 6h24M0 18h24" stroke="${c}"/><path d="M6 0v24M18 0v24" stroke="${c}" stroke-dasharray="3 3"/><rect x="9" y="9" width="6" height="6" fill="${c}"/>`,
  },
};

/** URL `data:` d'une tuile de motif, dans la couleur donnée. */
export function motifTileUrl(variant: MotifVariant, color: string): string {
  const tile = TILES[variant];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tile.size}" height="${tile.size}">${tile.svg(color)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const FADES = {
  none: undefined,
  radial: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
  bottom: "linear-gradient(to bottom, black, transparent)",
} as const;

interface MotifPatternProps {
  variant?: MotifVariant;
  /** Couleur des traits (hexadécimal ; les variables CSS ne passent pas dans une image). */
  color?: string;
  /** Facteur d'échelle du motif (1 = taille d'origine). */
  scale?: number;
  /** Intensité : utiliser `opacity-*`. Position : `-z-10`, etc. */
  className?: string;
  /** Fondu sur les bords : « none », « radial » ou « bottom ». */
  fade?: keyof typeof FADES;
}

/** Fond décoratif répétant un motif ; purement décoratif (aria-hidden). */
export function MotifPattern({ variant = "losanges", color = "#d4a23c", scale = 1, className, fade = "none" }: MotifPatternProps) {
  const size = TILES[variant].size * scale;
  const mask = FADES[fade];
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: motifTileUrl(variant, color),
        backgroundSize: `${size}px ${size}px`,
        ...(mask ? { maskImage: mask, WebkitMaskImage: mask } : {}),
      }}
    />
  );
}

interface MotifBandProps {
  className?: string;
  /** Hauteur de la frise en pixels. */
  height?: number;
}

/**
 * Frise horizontale aux couleurs du drapeau ivoirien (orange, blanc, vert), façon bande tissée.
 * Sert de séparateur de prestige entre deux sections.
 */
/** Couleurs officielles du drapeau de la Côte d'Ivoire. */
const FLAG = { orange: "#F77F00", white: "#FFFFFF", green: "#009E60" } as const;

export function MotifBand({ className, height = 14 }: MotifBandProps) {
  const id = useId();
  return (
    <svg
      aria-hidden
      focusable="false"
      className={cn("block w-full", className)}
      height={height}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="48" height={height} patternUnits="userSpaceOnUse">
          <rect width="48" height={height} fill="var(--color-kola-900)" />
          <path d={`M0 ${height} 12 0 24 ${height}Z`} fill={FLAG.orange} />
          <path d={`M24 ${height} 36 0 48 ${height}Z`} fill={FLAG.green} />
          <path d={`M12 0 24 ${height} 36 0Z`} fill={FLAG.white} />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
}

/** Petit losange ornemental, utilisé dans les libellés et séparateurs. */
export function MotifDiamond({ className }: { className?: string }) {
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 12 12" className={cn("size-2.5", className)}>
      <path d="M6 0 12 6 6 12 0 6Z" fill="currentColor" />
    </svg>
  );
}

/** Séparateur ornemental centré : filet — losange — filet. */
export function MotifDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-3 text-gold", className)}>
      <span className="h-px flex-1 bg-current opacity-40" />
      <MotifDiamond className="size-2" />
      <MotifDiamond className="size-3" />
      <MotifDiamond className="size-2" />
      <span className="h-px flex-1 bg-current opacity-40" />
    </div>
  );
}

/** Liseré tricolore du drapeau ivoirien (orange, blanc, vert). */
export function FlagStripe({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("flex h-1.5 w-20 overflow-hidden rounded-none", className)}>
      <span className="flex-1" style={{ backgroundColor: FLAG.orange }} />
      <span className="flex-1" style={{ backgroundColor: FLAG.white }} />
      <span className="flex-1" style={{ backgroundColor: FLAG.green }} />
    </span>
  );
}
