import { cn } from "@/lib/utils";

interface EmblemProps {
  className?: string;
  /** Texte alternatif ; laisser vide si un libellé visible accompagne l'emblème. */
  title?: string;
}

/**
 * Emblème provisoire du festival : un masque stylisé inscrit dans un losange.
 * Dessin original, à remplacer par le logo officiel dans /public/logos dès réception.
 */
export function Emblem({ className, title }: EmblemProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-10", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M24 1.5 46.5 24 24 46.5 1.5 24Z" fill="none" stroke="var(--color-ocre-400)" strokeWidth="1.5" />
      <path
        d="M24 9c-6.6 0-11 5.4-11 13.2 0 8.6 5 16.8 11 16.8s11-8.2 11-16.8C35 14.4 30.6 9 24 9Z"
        fill="currentColor"
      />
      <path d="M24 11v8" stroke="var(--color-ocre-400)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16.8 22.5h5M26.2 22.5h5" stroke="var(--color-ocre-400)" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 32h6" stroke="var(--color-ocre-400)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  /** Affiche la signature « Festival des Arts et de la Culture Dan ». */
  withTagline?: boolean;
  /** `light` : texte crème pour fonds sombres ; `current` : couleur du parent. */
  tone?: "dark" | "light" | "current";
}

/** Logotype : emblème et nom du festival. */
export function Logo({ className, withTagline = false, tone = "dark" }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        tone === "light" ? "text-kola-50" : tone === "dark" ? "text-brand" : "text-current",
        className,
      )}
    >
      <Emblem className="size-10 shrink-0 md:size-11" />
      <span className="flex flex-col leading-none">
        <span className="font-mono text-[0.5625rem] tracking-[0.32em] uppercase opacity-80">Festival</span>
        <span className="mt-0.5 font-display text-[1.6rem] leading-none tracking-[0.01em] uppercase md:text-[1.75rem]">
          Tonkpi Nihidaley
        </span>
        {withTagline && (
          <span className="mt-1.5 font-mono text-[0.625rem] tracking-[0.12em] uppercase opacity-75">
            Arts et Culture Dan
          </span>
        )}
      </span>
    </span>
  );
}
