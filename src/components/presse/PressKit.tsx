import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Link, PressDocument, SectionTone } from "@/types";

const KIND_META: Record<PressDocument["kind"], { label: string; icon: string }> = {
  "dossier-presse": { label: "Dossier de presse", icon: "solar:folder-with-files-linear" },
  communique: { label: "Communiqué", icon: "solar:document-text-linear" },
  programme: { label: "Programme", icon: "solar:calendar-linear" },
  logo: { label: "Logos", icon: "solar:pallete-2-linear" },
  photos: { label: "Photos HD", icon: "solar:gallery-wide-linear" },
};

export interface PressKitProps {
  documents: PressDocument[];
  /** Démarche d'accréditation (lien vers le contact). */
  accreditation?: { description: string; link: Link };
  title?: string;
  eyebrow?: string;
  description?: string;
  tone?: SectionTone;
  hidden?: boolean;
  id?: string;
}

/** Espace médias : documents téléchargeables et accréditation. */
export function PressKit({
  documents,
  accreditation,
  title = "Espace médias",
  eyebrow = "Ressources presse",
  description = "Dossier de presse, logos et photos haute définition pour vos publications.",
  tone = "dark",
  hidden,
  id = "espace-medias",
}: PressKitProps) {
  return (
    <Section tone={tone} motif="tissage" hidden={hidden} id={id} aria-labelledby={`${id}-title`}>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
          {documents.length === 0 ? (
            <div className="flex gap-4 rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
              <Icon icon="solar:folder-with-files-linear" aria-hidden className="size-6 shrink-0 text-gold" />
              <p>Le dossier de presse, les logos officiels et une sélection de photos seront mis à disposition ici prochainement.</p>
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {documents.map((doc) => {
                const meta = KIND_META[doc.kind];
                return (
                  <li key={doc.id}>
                    <a
                      href={doc.fileUrl}
                      download
                      className="group flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-gold"
                    >
                      <Icon icon={meta.icon} aria-hidden className="size-7 shrink-0 text-gold" />
                      <span className="flex-1">
                        <span className="block font-semibold">{doc.title}</span>
                        <span className="text-xs text-muted-foreground">
                          {meta.label}
                          {doc.sizeLabel && ` · ${doc.sizeLabel}`}
                        </span>
                      </span>
                      <Icon icon="solar:download-minimalistic-linear" aria-hidden className="size-5 text-muted-foreground group-hover:text-gold" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {accreditation && (
          <aside id="accreditation" aria-labelledby="accreditation-title" className="scroll-mt-28 self-start rounded-2xl bg-card/70 p-7 backdrop-blur-sm md:p-8">
            <Icon icon="solar:card-2-linear" aria-hidden className="size-9 text-gold" />
            <h3 id="accreditation-title" className="mt-5 font-display text-3xl leading-none">
              Accréditation presse
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{accreditation.description}</p>
            <Button asChild variant="gold" className="mt-6">
              <AppLink href={accreditation.link.href}>
                {accreditation.link.label}
                <Icon icon="solar:arrow-right-linear" aria-hidden />
              </AppLink>
            </Button>
          </aside>
        )}
      </div>
    </Section>
  );
}
