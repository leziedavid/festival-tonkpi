import type { EntityId } from "@/types";

/** Retourne les éléments correspondant aux identifiants, dans l'ordre des identifiants. */
export function pickByIds<T extends { id: EntityId }>(items: T[], ids: EntityId[]): T[] {
  const index = new Map(items.map((item) => [item.id, item]));
  return ids.flatMap((id) => {
    const item = index.get(id);
    return item ? [item] : [];
  });
}
