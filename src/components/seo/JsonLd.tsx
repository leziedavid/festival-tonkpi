import type { JsonLdObject } from "@/lib/seo";

interface JsonLdProps {
  data: JsonLdObject | JsonLdObject[];
}

/** Injecte des données structurées schema.org dans la page. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Échappe « < » pour empêcher toute fermeture prématurée de la balise script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
