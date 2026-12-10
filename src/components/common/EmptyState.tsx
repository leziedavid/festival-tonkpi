import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: string;
  action?: ReactNode;
  className?: string;
}

/** Message affiché quand une liste est vide (archives à compléter, programme à venir...). */
export function EmptyState({
  title,
  description,
  icon = "solar:archive-minimalistic-linear",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border px-6 py-12 text-center",
        className,
      )}
    >
      <Icon icon={icon} aria-hidden className="size-9 text-gold" />
      <p className="font-display text-display-sm">{title}</p>
      {description && <p className="max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
