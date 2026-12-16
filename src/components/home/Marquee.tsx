import { cn } from "@/lib/utils";

/** Bandeau défilant vert : mots en capitales séparés par des étoiles orange. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  if (items.length === 0) return null;
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-6 md:px-10">{item}</span>
          <span className="text-[0.5em] text-laterite-400">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <section
      aria-label="Le festival en quelques mots"
      className={cn("overflow-hidden bg-brand py-4 font-display text-3xl whitespace-nowrap text-white uppercase select-none md:py-6 md:text-5xl", className)}
    >
      <div className="flex w-max motion-safe:animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
