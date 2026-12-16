import { MediaImage } from "@/components/common/MediaImage";
import type { Speaker } from "@/types";

const ROLE_LABELS: Record<Speaker["role"], string> = {
  initiateur: "Initiateur",
  officiel: "Officiel",
  "invite-honneur": "Invité d'honneur",
  conferencier: "Conférencier",
  artiste: "Artiste",
  artisan: "Artisan",
  "autorite-coutumiere": "Autorité coutumière",
  organisateur: "Organisation",
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/** Carte d'invité : portrait (ou initiales sur motif), nom, fonction. */
export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <article className="group">
      <MediaImage
        image={speaker.photo}
        ratio="4/5"
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="rounded-2xl"
        imageClassName="grayscale-[30%] transition duration-700 ease-premium group-hover:scale-[1.03] group-hover:grayscale-0"
        fallback={{ motif: "points", label: initials(speaker.name) }}
      />
      <p className="eyebrow mt-4">{ROLE_LABELS[speaker.role]}</p>
      <h3 className="mt-1.5 font-display text-[1.75rem] leading-none">{speaker.name}</h3>
      {(speaker.title || speaker.organization) && (
        <p className="mt-1 text-sm text-muted-foreground">{[speaker.title, speaker.organization].filter(Boolean).join(" · ")}</p>
      )}
    </article>
  );
}
