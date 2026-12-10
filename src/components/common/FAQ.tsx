import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { FaqItem, SectionTone } from "@/types";
import { faqJsonLd } from "@/lib/seo";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export interface FAQProps {
  items: FaqItem[];
  title?: string;
  eyebrow?: string;
  description?: string;
  /** Contenu à gauche sous le titre (contact, lien vers la FAQ complète). */
  aside?: ReactNode;
  tone?: SectionTone;
  /** Ajoute les données structurées FAQPage. */
  structuredData?: boolean;
  hidden?: boolean;
  id?: string;
}

/** Questions fréquentes en accordéon accessible (clavier, aria-expanded). */
export function FAQ({
  items,
  title = "Questions fréquentes",
  eyebrow = "FAQ",
  description,
  aside,
  tone = "sand",
  structuredData = true,
  hidden,
  id = "faq",
}: FAQProps) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} className="mb-6 md:mb-8" />
          {aside}
        </div>
        <Reveal>
          <Accordion type="single" collapsible className="border-t border-border">
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-border">
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
      {structuredData && <JsonLd data={faqJsonLd(items)} />}
    </Section>
  );
}
