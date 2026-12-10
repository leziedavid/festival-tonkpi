import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { MediaImage } from "@/components/common/MediaImage";
import { OrdinalText } from "@/components/common/OrdinalText";
import { editionLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PressEditionReviewView } from "@/types";
import { PressList } from "./PressList";

interface PressEditionReviewsProps {
  reviews: PressEditionReviewView[];
}

/** Revue de presse par édition : photos, résumé, repères et articles sources. */
export function PressEditionReviews({ reviews }: PressEditionReviewsProps) {
  return (
    <div className="space-y-20 md:space-y-28">
      {reviews.map((review, index) => {
        const [main, ...others] = review.photos;
        return (
          <article key={review.editionYear} id={`presse-${review.editionYear}`} aria-labelledby={`presse-${review.editionYear}-title`} className="scroll-mt-28">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={cn("grid grid-cols-2 gap-3 lg:col-span-6", index % 2 === 1 && "lg:order-2")}>
                {main && <MediaImage image={main} ratio="16/10" sizes="(min-width: 1024px) 45vw, 100vw" className="col-span-2 rounded-2xl" />}
                {others.map((image) => (
                  <MediaImage key={image.src} image={image} ratio="4/3" sizes="(min-width: 1024px) 22vw, 50vw" className={cn("rounded-2xl", others.length === 1 && "col-span-2")} />
                ))}
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  {editionLabel(review.editionNumber)} · {review.editionYear}
                </p>
                <h3 id={`presse-${review.editionYear}-title`} className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  <OrdinalText text={review.title} />
                </h3>
                {review.editionTheme && <p className="mt-2 text-sm text-muted-foreground">Thème : « {review.editionTheme} »</p>}
                <div className="mt-5 space-y-4 leading-relaxed text-foreground/85">
                  {review.summary.map((paragraph) => (
                    <p key={paragraph}><OrdinalText text={paragraph} /></p>
                  ))}
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {review.keyFacts.map((fact) => (
                    <li key={fact} className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-sm">
                      <Icon icon="solar:star-shine-linear" aria-hidden className="size-4 text-gold" />
                      {fact}
                    </li>
                  ))}
                </ul>
                <AppLink href={`/editions/${review.editionYear}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                  Découvrir l&apos;édition {review.editionYear}
                  <Icon icon="solar:arrow-right-linear" aria-hidden />
                </AppLink>
              </div>
            </div>
            <div className="mt-8">
              <p className="mb-1 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">Sources · ce qu&apos;en dit la presse</p>
              <PressList articles={review.articles} />
            </div>
          </article>
        );
      })}
      <p className="text-sm text-muted-foreground">
        Résumés rédigés par le site à partir des articles cités ; les photos restent la propriété de leurs auteurs (crédit sur chaque image).
      </p>
    </div>
  );
}
