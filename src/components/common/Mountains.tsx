import { cn } from "@/lib/utils";

/**
 * Silhouettes de crêtes superposées, évocation des dix-huit montagnes de Man.
 * Purement décoratif ; teinte réglable par `className` (text-*).
 */
export function Mountains({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block w-full", className)}
    >
      <path
        d="M0 210 120 150 210 185 330 95 420 150 520 120 610 60 700 140 820 105 930 160 1040 80 1150 150 1260 115 1360 165 1440 140V320H0Z"
        fill="currentColor"
        opacity=".35"
      />
      <path
        d="M0 250 140 200 260 230 380 165 500 215 640 175 760 225 900 170 1010 215 1130 180 1260 230 1380 195 1440 215V320H0Z"
        fill="currentColor"
        opacity=".6"
      />
      <path d="M0 290 180 255 360 280 560 245 760 285 960 250 1160 282 1320 258 1440 275V320H0Z" fill="currentColor" />
    </svg>
  );
}
