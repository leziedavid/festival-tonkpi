import { Icon } from "@iconify/react";
import { Badge } from "@/components/ui/badge";
import type { VerificationStatus } from "@/types";

interface StatusBadgeProps {
  status: VerificationStatus;
  /** Affiche aussi les contenus « draft » (utile en relecture interne). */
  showDraft?: boolean;
  label?: string;
  className?: string;
}

/**
 * Signale une information incomplète. Rien n'est affiché pour une donnée vérifiée :
 * le public ne voit « À documenter » que lorsque l'information manque réellement.
 */
export function StatusBadge({ status, showDraft = false, label, className }: StatusBadgeProps) {
  if (status === "verified" || (status === "draft" && !showDraft)) return null;
  const isDraft = status === "draft";
  return (
    <Badge variant="pending" className={className}>
      <Icon icon={isDraft ? "solar:pen-new-square-linear" : "solar:document-add-linear"} aria-hidden />
      {label ?? (isDraft ? "À valider" : "À documenter")}
    </Badge>
  );
}
