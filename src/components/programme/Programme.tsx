import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProgrammeDay as ProgrammeDayData, SectionTone } from "@/types";
import { formatDate } from "@/lib/format";
import { ProgrammeDay, type SessionCategoryMap } from "./ProgrammeDay";

export interface ProgrammeProps {
  days: ProgrammeDayData[];
  categories: SessionCategoryMap;
  title?: string;
  eyebrow?: string;
  description?: string;
  tone?: SectionTone;
  /** Contenu sous le programme (lien « Programme complet », téléchargement PDF). */
  footer?: ReactNode;
  hidden?: boolean;
  id?: string;
}

/**
 * Programme par journées (onglets accessibles : flèches du clavier entre les jours).
 * Si aucune session n'est publiée, un seul message « Programme à venir » est affiché.
 */
export function Programme({
  days,
  categories,
  title = "Programme",
  eyebrow = "Jour après jour",
  description,
  tone = "sand",
  footer,
  hidden,
  id = "programme",
}: ProgrammeProps) {
  const hasSessions = days.some((day) => day.sessions.length > 0);

  return (
    <Section tone={tone} hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
      {days.length === 0 ? (
        <EmptyState
          icon="solar:calendar-search-linear"
          title="Programme détaillé à venir"
          description="Horaires, lieux et intervenants seront publiés dès l'annonce officielle."
        />
      ) : !hasSessions ? (
        <div>
          {/* Journées connues, sessions pas encore publiées : on montre la structure du festival. */}
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {days.map((day) => (
              <li key={day.id} className="relative overflow-hidden rounded-2xl border border-dashed border-border bg-card p-6">
                <span aria-hidden className="absolute right-4 -bottom-5 font-display text-8xl leading-none text-foreground/6">
                  {day.dayNumber}
                </span>
                <p className="eyebrow">Jour {day.dayNumber}</p>
                <p className="mt-3 font-display text-xl">{day.title ?? (day.date ? formatDate(day.date, { dateStyle: "full" }) : "Date à annoncer")}</p>
                <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon icon="solar:hourglass-line-linear" aria-hidden className="size-4 text-gold" />
                  Programme à venir
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">
            Horaires, lieux et intervenants seront publiés dès l&apos;annonce officielle du comité d&apos;organisation.
          </p>
        </div>
      ) : (
        <Tabs defaultValue={days[0].id}>
          <TabsList className="mb-8 h-auto w-full justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-0">
            {days.map((day) => (
              <TabsTrigger
                key={day.id}
                value={day.id}
                className="h-11 flex-none rounded-none border border-border px-6 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Icon icon="solar:calendar-linear" aria-hidden />
                Jour {day.dayNumber}
              </TabsTrigger>
            ))}
          </TabsList>
          {days.map((day) => (
            <TabsContent key={day.id} value={day.id}>
              <ProgrammeDay day={day} categories={categories} />
            </TabsContent>
          ))}
        </Tabs>
      )}
      {footer && <div className="mt-10">{footer}</div>}
    </Section>
  );
}
