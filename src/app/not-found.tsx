import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";

/** Page 404 aux couleurs du festival. */
export default function NotFound() {
  return (
    <PageHeader
      eyebrow="Erreur 404"
      title="Cette page s'est perdue dans les montagnes"
      description="Le lien est peut-être incorrect ou la page a été déplacée. Reprenez le chemin depuis l'accueil ou explorez les éditions du festival."
    >
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg" variant="gold">
          <AppLink href="/">
            <Icon icon="solar:home-2-linear" aria-hidden />
            Retour à l&apos;accueil
          </AppLink>
        </Button>
        <Button asChild size="lg" variant="outline">
          <AppLink href="/editions">Les éditions</AppLink>
        </Button>
      </div>
    </PageHeader>
  );
}
