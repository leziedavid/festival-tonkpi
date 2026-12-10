import { Icon } from "@iconify/react";
import type { SectionTone, Statistic } from "@/types";
import { cn } from "@/lib/utils";
import { AnimatedCounter } from "./AnimatedCounter";
import { RevealGroup, RevealItem } from "./Reveal";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export interface StatisticsProps {
  items: Statistic[];
  title?: string;
  eyebrow?: string;
  description?: string;
  tone?: SectionTone;
  /** Masque les chiffres non communiqués (`value: null`). Par défaut : oui. */
  hideUnknown?: boolean;
  hidden?: boolean;
  id?: string;
}

/** Chiffres clés animés. Une valeur inconnue n'est jamais inventée. */
export function Statistics({
  items,
  title = "Le festival en chiffres",
  eyebrow = "Chiffres clés",
  description,
  tone = "dark",
  hideUnknown = true,
  hidden,
  id = "chiffres",
}: StatisticsProps) {
  const visible = hideUnknown ? items.filter((item) => item.value !== null) : items;
  if (visible.length === 0) return null;

  return (
    <Section tone={tone} motif="points" hidden={hidden} aria-labelledby={`${id}-title`} id={id}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} align="center" />
      <RevealGroup
        as="ul"
        className={cn(
          "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border",
          visible.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {visible.map((stat) => (
          <RevealItem as="li" key={stat.id} className="flex flex-col items-center gap-3 bg-background px-4 py-10 text-center md:py-14">
            {stat.icon && <Icon icon={stat.icon} aria-hidden className="size-7 text-gold" />}
            <span className="font-display text-display-lg text-gold">
              {stat.value === null ? (
                "—"
              ) : (
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} raw={stat.format === "year"} />
              )}
            </span>
            <span className="text-sm font-semibold tracking-wide">{stat.label}</span>
            {stat.value === null ? (
              <span className="text-xs text-muted-foreground">À documenter</span>
            ) : (
              stat.description && <span className="max-w-[16rem] text-xs text-muted-foreground">{stat.description}</span>
            )}
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
