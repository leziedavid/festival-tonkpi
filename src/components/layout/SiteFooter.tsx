import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { MotifBand } from "@/components/common/Motif";
import { Mountains } from "@/components/common/Mountains";
import { EditionThemeScope } from "@/components/common/EditionThemeScope";
import type {
  ContactChannel,
  EditionTheme,
  NavGroup,
  SocialLink,
} from "@/types";

/* Le jeu Solar ne contient pas de logos de marques : icône générique + nom du réseau. */
const SOCIALS: Record<SocialLink["network"], { icon: string; label: string }> =
  {
    facebook: { icon: "solar:global-linear", label: "Facebook" },
    instagram: { icon: "solar:camera-linear", label: "Instagram" },
    youtube: { icon: "solar:play-circle-linear", label: "YouTube" },
    tiktok: { icon: "solar:music-note-linear", label: "TikTok" },
    x: { icon: "solar:chat-round-line-linear", label: "X" },
    linkedin: { icon: "solar:case-round-linear", label: "LinkedIn" },
    whatsapp: { icon: "solar:chat-round-dots-linear", label: "WhatsApp" },
  };

const CONTACT_ICONS: Record<ContactChannel["kind"], string> = {
  email: "solar:letter-linear",
  phone: "solar:phone-linear",
  whatsapp: "solar:chat-round-dots-linear",
  address: "solar:map-point-linear",
};

interface SiteFooterProps {
  groups: NavGroup[];
  description: string;
  contacts?: ContactChannel[];
  socials?: SocialLink[];
  /** Ex. « 2017 – 2026 ». */
  yearsLabel: string;
  /** Couleurs de l'édition en cours (vert profond et accent vif en 2026). */
  theme: EditionTheme;
}

/** Pied de page premium : crêtes, logo, colonnes de liens, contacts, réseaux. */
export function SiteFooter({
  groups,
  description,
  contacts = [],
  socials = [],
  yearsLabel,
  theme,
}: SiteFooterProps) {
  return (
    <EditionThemeScope theme={theme}>
      <footer
        className="tone-edition relative bg-background text-foreground"
      >
        <Mountains className="absolute inset-x-0 bottom-full h-12 translate-y-px text-background md:h-20" />
        <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_2fr]">
          <div className="flex flex-col gap-6">
            <Logo tone="light" withTagline />
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              {description}
            </p>
            {socials.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Réseaux sociaux">
                {socials.map((social) => (
                  <li key={social.network}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-border px-3.5 py-2 text-sm transition-colors hover:border-edition-accent hover:text-edition-accent"
                    >
                      <Icon
                        icon={SOCIALS[social.network].icon}
                        aria-hidden
                        className="size-4"
                      />
                      {SOCIALS[social.network].label}
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="eyebrow mb-4 text-edition-accent">{group.title}</p>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <AppLink
                        href={item.href}
                        className="text-sm text-white/90 transition-colors hover:text-edition-accent"
                      >
                        {item.label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            {contacts.length > 0 && (
              <div>
                <p className="eyebrow mb-4 text-edition-accent">Contact</p>
                <ul className="space-y-3">
                  {contacts.map((contact) => (
                    <li
                      key={contact.value}
                      className="flex gap-2.5 text-sm text-white/90"
                    >
                      <Icon
                        icon={CONTACT_ICONS[contact.kind]}
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-edition-accent"
                      />
                      {contact.href ? (
                        <AppLink
                          href={contact.href}
                          className="hover:text-edition-accent"
                        >
                          {contact.value}
                        </AppLink>
                      ) : (
                        <span>{contact.value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
        <div className="border-t border-white/15">
          <Container className="flex flex-col gap-3 py-6 text-xs text-white/75 md:flex-row md:items-center md:justify-between">
            <p>
              © {yearsLabel} Festival Tonkpi Nihidaley · Le Festival des Arts et
              de la Culture Dan
            </p>
            <p className="flex items-center gap-1.5">
              <Icon
                icon="solar:map-point-linear"
                aria-hidden
                className="size-3.5"
              />
              Man, région du Tonkpi, Côte d&apos;Ivoire
            </p>
          </Container>
        </div>
        <MotifBand height={8} />
      </footer>
    </EditionThemeScope>
  );
}
