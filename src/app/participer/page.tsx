import { Icon } from "@iconify/react";
import { AppLink, CtaBanner, FAQ, PageHeader } from "@/components/common";
import { GallerySection } from "@/components/gallery";
import { ParticipationOptions, ParticipationSteps } from "@/components/participation";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getCurrentEdition, getFaq, getPageVisual, getParticipationOptions, getParticipationSteps, getVolunteerPhotos } from "@/services";

const PATH = "/participer";
const TITLE = "Participer";
const DESCRIPTION =
  "Visiteur, artisan, exposant, partenaire, investisseur, média ou bénévole : toutes les façons de prendre part au Festival Tonkpi Nihidaley à Man.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** /participer : profils de participation, démarche et questions pratiques. */
export default async function ParticipatePage() {
  const [options, steps, faq, edition, volunteers] = await Promise.all([
    getParticipationOptions(),
    getParticipationSteps(),
    getFaq(),
    getCurrentEdition(),
    getVolunteerPhotos(),
  ]);
  const practicalFaq = faq.filter((item) => item.category !== "festival");

  return (
    <>
      <PageHeader
        image={await getPageVisual("participer")}
        eyebrow={`Édition ${edition.year}`}
        title="Faites vivre le festival avec nous"
        description="Que vous veniez découvrir les masques et les danses, présenter vos créations, soutenir l'événement ou le raconter, il y a une place pour vous au Festival Tonkpi Nihidaley."
        breadcrumbs={[{ name: TITLE, path: PATH }]}
        motif="points"
      >
        <nav aria-label="Profils de participation">
          <ul className="flex flex-wrap gap-2">
            {options.map((option) => (
              <li key={option.id}>
                <AppLink
                  href={`#${option.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon icon={option.icon} aria-hidden className="size-4" />
                  {option.title}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <ParticipationOptions options={options} />
      <ParticipationSteps steps={steps} />
      <GallerySection
        id="nos-benevoles"
        items={volunteers}
        eyebrow="Ils l'ont fait"
        title="Nos bénévoles"
        description="Les bénévoles de la 2e édition (2018), au cœur du festival."
        action={<AppLink href="/contact?objet=benevole" className="font-semibold text-primary hover:underline">Devenir bénévole</AppLink>}
        emptyMessage={false}
        tone="white"
      />
      <FAQ items={practicalFaq} title="Questions pratiques" eyebrow="FAQ" tone="sand" structuredData />

      <CtaBanner
        eyebrow="Contact"
        title="Une question, un projet ?"
        description="Le comité d'organisation étudie chaque demande de participation."
        primary={{ label: "Écrire au comité", href: "/contact" }}
        secondary={{ label: "Voir le programme", href: "/programme" }}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Accueil", path: "/" }, { name: TITLE, path: PATH }])} />
    </>
  );
}
