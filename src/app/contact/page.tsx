import { Suspense } from "react";
import { Contact, ContactFromQuery, PageHeader, Section, SectionHeading } from "@/components/common";
import { ParticipationOptions } from "@/components/participation";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getContactShortcuts, getContactSubjects, getFestival, getPageVisual } from "@/services";

const PATH = "/contact";
const TITLE = "Contact";
const DESCRIPTION =
  "Contactez le comité d'organisation du Festival Tonkpi Nihidaley : informations, presse, partenariats, exposants, archives et bénévolat.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /contact : coordonnées, formulaire (objet présélectionnable par ?objet=) et raccourcis. */
export default async function ContactPage() {
  const [festival, subjects, shortcuts] = await Promise.all([getFestival(), getContactSubjects(), getContactShortcuts()]);
  const email = festival.contacts.find((channel) => channel.kind === "email")?.value ?? siteConfig.contactEmail;
  const formProps = { channels: festival.contacts, subjects, recipientEmail: email };

  return (
    <>
      <PageHeader
        image={await getPageVisual("contact")}
        eyebrow="Comité d'organisation"
        title="Contactez-nous"
        description="Une question, un projet de partenariat, une demande d'accréditation ou des archives à partager : écrivez au comité du Festival Tonkpi Nihidaley."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="points"
      />

      <Section tone="light" id="formulaire" aria-labelledby="formulaire-title">
        <SectionHeading id="formulaire-title" eyebrow="Écrire au comité" title="Votre message" />
        {/* L'objet présélectionné dépend de l'URL : lu sous Suspense, le reste de la page reste statique. */}
        <Suspense fallback={<Contact {...formProps} />}>
          <ContactFromQuery {...formProps} />
        </Suspense>
      </Section>

      <ParticipationOptions options={shortcuts} eyebrow="Avant d'écrire" title="Votre réponse est peut-être ici" tone="sand" id="raccourcis" />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
