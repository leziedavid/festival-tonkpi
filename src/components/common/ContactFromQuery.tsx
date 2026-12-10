"use client";

import { useSearchParams } from "next/navigation";
import { Contact, type ContactProps } from "./Contact";

/**
 * Formulaire de contact dont l'objet est présélectionné par l'URL (/contact?objet=presse).
 * À placer sous <Suspense> : la lecture de l'URL ne bloque pas le rendu du reste de la page.
 */
export function ContactFromQuery(props: Omit<ContactProps, "defaultSubject">) {
  const subject = useSearchParams().get("objet") ?? undefined;
  // La clé remonte le formulaire quand l'objet change (defaultValue n'est lu qu'au montage).
  return <Contact key={subject ?? "default"} {...props} defaultSubject={subject} />;
}
