import { Icon } from "@iconify/react";
import { EmptyState } from "@/components/common/EmptyState";
import { Badge } from "@/components/ui/badge";
import type { ProgrammeDay as ProgrammeDayData, SessionCategory } from "@/types";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export type SessionCategoryMap = Record<SessionCategory, { label: string; icon: string }>;

interface ProgrammeDayProps {
  day: ProgrammeDayData;
  categories: SessionCategoryMap;
  /** Affiche l'en-tête de la journée (masqué quand les onglets le portent déjà). */
  showHeader?: boolean;
}

/** Une journée du festival : liste chronologique des sessions. */
export function ProgrammeDay({ day, categories, showHeader = true }: ProgrammeDayProps) {
  return (
    <div>
      {showHeader && (
        <header className="mb-6">
          <p className="eyebrow">Jour {day.dayNumber}</p>
          <h3 className="mt-2 text-display-sm">{day.title ?? (day.date ? formatDate(day.date, { dateStyle: "full" }) : `Jour ${day.dayNumber}`)}</h3>
        </header>
      )}
      {day.sessions.length === 0 ? (
        <EmptyState
          icon="solar:calendar-search-linear"
          title="Programme à venir"
          description="Le détail de cette journée sera publié dès l'annonce officielle du comité d'organisation."
        />
      ) : (
        <ol className="divide-y divide-border rounded-2xl border border-border bg-card">
          {day.sessions.map((session) => {
            const category = categories[session.category];
            return (
              <li key={session.id} className={cn("grid gap-3 p-5 md:grid-cols-[7rem_1fr] md:gap-6 md:p-6", session.highlight && "bg-accent/40")}>
                <p className="font-display text-lg tabular-nums text-gold">
                  {session.startTime ?? "—"}
                  {session.endTime && <span className="text-sm text-muted-foreground"> – {session.endTime}</span>}
                </p>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      <Icon icon={category.icon} aria-hidden />
                      {category.label}
                    </Badge>
                    {session.highlight && <Badge variant="gold">Temps fort</Badge>}
                  </div>
                  <h4 className="mt-2.5 font-display text-[1.75rem] leading-none">{session.title}</h4>
                  {session.description && <p className="mt-1.5 text-sm text-muted-foreground">{session.description}</p>}
                  {session.venue && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Icon icon="solar:map-point-linear" aria-hidden className="size-4" />
                      {session.venue}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
