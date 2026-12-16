import { Icon } from "@iconify/react";
import type { SectionTone, Testimonial } from "@/types";
import { MediaImage } from "./MediaImage";
import { RevealGroup, RevealItem } from "./Reveal";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

/** Citation d'un témoin. */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 md:p-8">
      <Icon icon="solar:chat-square-like-linear" aria-hidden className="size-8 text-gold" />
      <blockquote className="mt-5 flex-1 font-sans font-light text-xl leading-snug">« {testimonial.quote} »</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {testimonial.photo && (
          <MediaImage image={testimonial.photo} ratio="1/1" sizes="48px" className="size-12 shrink-0 rounded-full" />
        )}
        <span>
          <span className="block font-semibold">{testimonial.author}</span>
          {(testimonial.authorRole || testimonial.editionYear) && (
            <span className="block text-sm text-muted-foreground">
              {[testimonial.authorRole, testimonial.editionYear && `Édition ${testimonial.editionYear}`].filter(Boolean).join(" · ")}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

export interface TestimonialsProps {
  items: Testimonial[];
  title?: string;
  eyebrow?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Témoignages authentiques ; la section disparaît s'il n'y en a aucun. */
export function Testimonials({ items, title = "Ils ont vécu le festival", eyebrow = "Témoignages", tone = "dark", hidden, id = "temoignages" }: TestimonialsProps) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone} motif="losanges" hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} align="center" />
      <RevealGroup as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <RevealItem as="li" key={item.id}>
            <TestimonialCard testimonial={item} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
