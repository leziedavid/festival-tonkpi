import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProgrammeDay as ProgrammeDayData, SectionTone } from "@/types";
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
      {!hasSessions || days.length === 0 ? (
        <EmptyState
          icon="solar:calendar-search-linear"
          title="Programme détaillé à venir"
          description={`${days.length > 0 ? `${days.length} journées de festivités. ` : ""}Horaires, lieux et intervenants seront publiés dès l'annonce officielle.`}
        />
      ) : (
        <Tabs defaultValue={days[0].id}>
          <TabsList className="mb-8 h-auto w-full justify-start gap-2 overflow-x-auto rounded-full bg-transparent p-0">
            {days.map((day) => (
              <TabsTrigger
                key={day.id}
                value={day.id}
                className="h-11 flex-none rounded-full border border-border px-6 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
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
