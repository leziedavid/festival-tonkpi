import { Icon } from "@iconify/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Container,
  EditionThemeScope,
  Logo,
  MotifBand,
  MotifDivider,
  MotifPattern,
  Reveal,
  RevealGroup,
  RevealItem,
  Section,
  SectionHeading,
} from "@/components/common";
import { motifs, palette, sampleEditionThemes, sectionTones, typeScale } from "@/config/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Design system",
  description: "Référentiel visuel du site du Festival Tonkpi Nihidaley.",
  path: "/design-system",
  noIndex: true,
});

const buttonVariants = ["default", "gold", "outline", "secondary", "ghost", "link"] as const;

/** Vitrine interne du design system : couleurs, typographie, composants, tons et motifs. */
export default function DesignSystemPage() {
  return (
    <>
      {/* En-tête */}
      <Section tone="dark" spacing="lg" motif="losanges">
        <Logo tone="light" withTagline className="mb-12" />
        <p className="eyebrow mb-5">Design system · v1</p>
        <h1 className="max-w-4xl text-display-2xl font-medium">
          La <span className="text-gradient-gold italic">culture Dan</span>, en langage visuel.
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-muted-foreground">
          Terre de latérite, or des parures, forêt des montagnes de Man, orange, blanc et vert du drapeau ivoirien :
          une palette enracinée, une typographie de prestige et des motifs originaux.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button variant="gold" size="lg">
            <Icon icon="solar:ticket-bold" aria-hidden />
            Participer
          </Button>
          <Button variant="glass" size="lg">
            Découvrir le festival
            <Icon icon="solar:arrow-right-linear" aria-hidden />
          </Button>
        </div>
      </Section>
      <MotifBand />

      {/* Palette */}
      <Section aria-labelledby="ds-palette">
        <SectionHeading
          id="ds-palette"
          eyebrow="Couleurs"
          title="Une palette tirée de la terre et de la forêt"
          description="Chaque couple texte et fond utilisé respecte le niveau AA des WCAG (contraste au moins 4,5:1)."
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map((family) => (
            <RevealItem key={family.token} className="overflow-hidden rounded-2xl bg-card shadow-soft">
              <div className="flex h-28">
                {family.shades.map((shade) => (
                  <div
                    key={shade.step}
                    className="flex flex-1 items-end p-2 text-[0.625rem] font-semibold"
                    style={{ background: shade.hex, color: shade.step >= 500 ? "#fbfaf6" : "#072619" }}
                  >
                    {shade.step}
                  </div>
                ))}
              </div>
              <div className="p-5">
                <h3 className="text-display-sm">{family.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{family.meaning}</p>
                <code className="mt-3 inline-block rounded bg-muted px-2 py-0.5 text-xs">
                  bg-{family.token}-500
                </code>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Typographie */}
      <Section tone="sand" aria-labelledby="ds-type">
        <SectionHeading
          id="ds-type"
          eyebrow="Typographie"
          title="Fraunces pour le prestige, Manrope pour la lecture"
          description="Une échelle fluide qui s'adapte du mobile au grand écran, sans saut brusque."
        />
        <div className="divide-y divide-border">
          {typeScale.map((item) => (
            <div key={item.token} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:items-baseline">
              <div className="text-sm text-muted-foreground">
                <p className="font-semibold text-foreground">{item.label}</p>
                <p>{item.usage}</p>
              </div>
              <p className={cn(item.token, item.token !== "text-lead" && "font-display font-medium")}>
                Le pays Dan, terre des masques
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Composants */}
      <Section aria-labelledby="ds-components">
        <SectionHeading id="ds-components" eyebrow="Composants" title="Boutons et pastilles" />
        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            {buttonVariants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {(["xs", "sm", "default", "lg", "xl"] as const).map((size) => (
              <Button key={size} size={size}>
                Taille {size}
              </Button>
            ))}
            <Button size="icon" variant="outline" aria-label="Partager">
              <Icon icon="solar:share-linear" aria-hidden />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Officiel</Badge>
            <Badge variant="gold">
              <Icon icon="solar:star-bold" aria-hidden />
              9e édition
            </Badge>
            <Badge variant="forest">Tourisme</Badge>
            <Badge variant="indigo">Business</Badge>
            <Badge variant="laterite">Culture</Badge>
            <Badge variant="pending">
              <Icon icon="solar:document-add-linear" aria-hidden />À documenter
            </Badge>
            <Badge variant="outline">Contour</Badge>
          </div>
          <MotifDivider className="py-4" />
          <Accordion type="single" collapsible className="max-w-2xl">
            <AccordionItem value="a">
              <AccordionTrigger>Où se déroule le festival ?</AccordionTrigger>
              <AccordionContent>À Man, chef-lieu de la région du Tonkpi, à l&apos;ouest de la Côte d&apos;Ivoire.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>Le composant est-il accessible au clavier ?</AccordionTrigger>
              <AccordionContent>Oui : Tab pour atteindre une question, Entrée ou Espace pour l&apos;ouvrir.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Section>

      {/* Tons de section */}
      <Section tone="white" aria-labelledby="ds-tones">
        <SectionHeading
          id="ds-tones"
          eyebrow="Tons de section"
          title="Les composants s'adaptent seuls au fond"
          description="Une section redéfinit ses couleurs sémantiques : titres, textes, boutons et pastilles suivent."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectionTones.map((tone) => (
            <Section
              key={tone}
              tone={tone}
              spacing="none"
              container={false}
              motif="points"
              className="rounded-2xl p-7 shadow-soft"
            >
              <p className="eyebrow">Ton « {tone} »</p>
              <h3 className="mt-3 text-display-sm">Montagnes de Man</h3>
              <p className="mt-2 text-sm text-muted-foreground">La Dent de Man et ses cascades.</p>
              <Button size="sm" className="mt-5">
                En savoir plus
              </Button>
            </Section>
          ))}
        </div>
      </Section>

      {/* Motifs */}
      <Section tone="sand" aria-labelledby="ds-motifs">
        <SectionHeading
          id="ds-motifs"
          eyebrow="Motifs"
          title="Une grammaire décorative originale"
          description="Dessins vectoriels légers, en couleur courante, inspirés de la géométrie Dan sans reproduire d'œuvre existante."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {motifs.map((motif) => (
            <figure key={motif.variant} className="overflow-hidden rounded-2xl bg-kola-900 shadow-soft">
              <div className="relative h-40 text-ocre-400">
                <MotifPattern variant={motif.variant} className="opacity-60" />
              </div>
              <figcaption className="p-4 text-sm text-kola-50">{motif.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Identité par édition */}
      <Section aria-labelledby="ds-editions">
        <SectionHeading
          id="ds-editions"
          eyebrow="Identité d'édition"
          title="Chaque année a sa propre couleur"
          description="<EditionThemeScope /> applique les couleurs et le motif d'une édition à toute sa page."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {sampleEditionThemes.map(({ label, theme }) => (
            <EditionThemeScope key={label} theme={theme}>
              <Section tone="edition" spacing="none" container={false} motif={theme.motif} className="rounded-2xl p-8">
                <Badge variant="edition">{label}</Badge>
                <p className="mt-6 font-display text-display-xl text-edition-accent">2026</p>
                <p className="mt-2 text-muted-foreground">Culture et Communication</p>
                <Button variant="edition" className="mt-6">
                  Voir l&apos;édition
                </Button>
              </Section>
            </EditionThemeScope>
          ))}
        </div>
      </Section>

      <Container className="pb-16">
        <Reveal>
          <MotifDivider />
        </Reveal>
      </Container>
    </>
  );
}
