import { Icon } from "@iconify/react";
import { Countdown, CtaBanner, PageHeader } from "@/components/common";
import { OrdinalText } from "@/components/common/OrdinalText";
import { Programme, ProgrammeFormats } from "@/components/programme";
import { JsonLd } from "@/components/seo/JsonLd";
import { editionLabel, formatDateRange } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata, eventJsonLd } from "@/lib/seo";
import { getCurrentEdition, getPageVisual, getProgramme, getProgrammeFormats, getSessionCategories } from "@/services";

const PATH = "/programme";

export async function generateMetadata() {
  const edition = await getCurrentEdition();
  return buildMetadata({
    title: `Programme ${edition.year}`,
    description: `Programme de la ${editionLabel(edition.number)} du Festival Tonkpi Nihidaley${edition.theme ? ` : « ${edition.theme} »` : ""}. Cérémonies, masques, concerts, conférences, expositions et visites à Man.`,
    path: PATH,
  });
}

/** /programme : programme de l'édition en cours, jour par jour, et grands rendez-vous du festival. */
export default async function ProgrammePage() {
  const edition = await getCurrentEdition();
  const [days, categories, { formats, source }] = await Promise.all([
    getProgramme(edition.year),
    getSessionCategories(),
    getProgrammeFormats(),
  ]);

  const meta = [
    { icon: "solar:calendar-linear", label: edition.dates ? formatDateRange(edition.dates.start, edition.dates.end) : "Dates à annoncer" },
    { icon: "solar:map-point-linear", label: edition.location },
    ...(days.length > 0 ? [{ icon: "solar:confetti-linear", label: `${days.length} jours de festivités` }] : []),
  ];

  return (
    <>
      <PageHeader
        image={await getPageVisual("programme")}
        eyebrow={
          <>
            <OrdinalText text={editionLabel(edition.number)} /> · {edition.year}
          </>
        }
        title={`Programme ${edition.year}`}
        description={edition.theme ? `Thème de l'édition : « ${edition.theme} ».` : undefined}
        breadcrumbs={[{ name: "Programme", path: PATH }]}
        motif="points"
      >
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
          {meta.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <Icon icon={item.icon} aria-hidden className="size-4.5 text-gold" />
              {item.label}
            </li>
          ))}
        </ul>
        {/* Sans date officielle, le compte à rebours ferait doublon avec « Dates à annoncer ». */}
        {edition.dates && <Countdown target={edition.dates.start} className="mt-8" />}
      </PageHeader>

      <Programme
        days={days}
        categories={categories}
        eyebrow="Jour après jour"
        title="Le déroulé du festival"
        tone="light"
      />

      <ProgrammeFormats
        formats={formats}
        source={source}
        description="Un aperçu de la diversité du festival, à travers les activités inscrites au programme de sa première édition."
      />

      <CtaBanner
        eyebrow="Participer"
        title="Exposer, se produire, intervenir"
        description="Artistes, artisans, conférenciers, partenaires : proposez votre participation au programme."
        primary={{ label: "Participer au festival", href: "/participer" }}
        secondary={{ label: "Revivre les éditions", href: "/editions" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: "Programme", path: PATH }])} />
      {edition.dates && (
        <JsonLd
          data={eventJsonLd({
            name: `Festival Tonkpi Nihidaley ${edition.year}`,
            description: edition.summary,
            startDate: edition.dates.start,
            endDate: edition.dates.end,
            path: PATH,
          })}
        />
      )}
    </>
  );
}
