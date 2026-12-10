import { Fragment } from "react";

const ORDINAL = /\b(\d+)(re|er|e)\b/g;

/**
 * Affiche un texte en mettant les suffixes ordinaux en exposant :
 * « 9e édition » → 9<sup>e</sup> édition, « 1re » → 1<sup>re</sup>.
 */
export function OrdinalText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(ORDINAL)) {
    const index = match.index ?? 0;
    parts.push(text.slice(last, index));
    parts.push(
      <Fragment key={index}>
        {match[1]}
        <sup className="text-[0.62em] leading-none">{match[2]}</sup>
      </Fragment>,
    );
    last = index + match[0].length;
  }
  parts.push(text.slice(last));
  // Un seul élément : évite que le `gap` d'un parent flex sépare le nombre de son suffixe.
  return <span>{parts}</span>;
}
