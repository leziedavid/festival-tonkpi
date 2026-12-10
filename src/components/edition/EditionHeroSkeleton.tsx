import { Container } from "@/components/common/Container";
import { Mountains } from "@/components/common/Mountains";

/** Gabarit de chargement d'une fiche d'édition : mêmes dimensions que <EditionHero> (pas de décalage). */
export function EditionHeroSkeleton() {
  return (
    <div aria-busy="true" aria-label="Chargement de l'édition">
      <div className="tone-dark relative overflow-hidden bg-background pt-32 md:pt-40">
        <Container className="pb-24 md:pb-32">
          <div className="h-4 w-48 animate-pulse rounded bg-foreground/10" />
          <div className="mt-10 h-6 w-24 animate-pulse rounded-full bg-foreground/10" />
          <div className="mt-6 h-[clamp(3rem,8vw,5.5rem)] w-40 animate-pulse rounded-lg bg-foreground/10" />
          <div className="mt-4 h-[clamp(2.5rem,6vw,4.5rem)] w-full max-w-3xl animate-pulse rounded-lg bg-foreground/10" />
          <div className="mt-8 h-4 w-72 animate-pulse rounded bg-foreground/10" />
        </Container>
        <Mountains className="absolute inset-x-0 bottom-0 h-16 text-kola-50 md:h-24" />
      </div>
      <div className="min-h-[50vh] bg-kola-50" />
    </div>
  );
}
