import { Icon } from "@iconify/react";
import { AppLink } from "@/components/common/AppLink";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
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

/** Pied de page : aplat vert, colonnes en Space Mono, grand nom du festival en filigrane. */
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
      <footer className="tone-dark tf-panel relative overflow-hidden border-t border-white/10 bg-background text-foreground">
        <Container className="grid gap-12 pt-20 pb-10 md:pt-24 lg:grid-cols-[1.2fr_2fr] lg:gap-20">
          <div className="flex flex-col gap-7">
            <Logo tone="light" withTagline />
            <p className="max-w-xs font-mono text-[11px] leading-[1.9] tracking-[0.06em] text-white/80 uppercase">
              {description}
            </p>
            {socials.length > 0 && (
              <ul className="flex flex-wrap" aria-label="Réseaux sociaux">
                {socials.map((social) => (
                  <li key={social.network} className="-ml-px first:ml-0">
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SOCIALS[social.network].label} (nouvel onglet)`}
                      className="flex size-10 items-center justify-center border border-white/25 transition-colors hover:bg-white hover:text-brand"
                    >
                      <Icon icon={SOCIALS[social.network].icon} aria-hidden className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="mb-5 font-mono text-[11px] tracking-[0.12em] text-white/60 uppercase">{group.title}</p>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <AppLink href={item.href} className="text-sm text-white/90 transition-colors hover:text-laterite-400">
                        {item.label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            {contacts.length > 0 && (
              <div>
                <p className="mb-5 font-mono text-[11px] tracking-[0.12em] text-white/60 uppercase">Contact</p>
                <ul className="space-y-3">
                  {contacts.map((contact) => (
                    <li key={contact.value} className="flex gap-2.5 text-sm text-white/90">
                      <Icon icon={CONTACT_ICONS[contact.kind]} aria-hidden className="mt-0.5 size-4 shrink-0 text-laterite-400" />
                      {contact.href ? (
                        <AppLink href={contact.href} className="hover:text-laterite-400">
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

        <Container aria-hidden className="pointer-events-none select-none">
          <p className="font-display text-[clamp(5rem,19vw,17rem)] leading-[0.85] text-white/[0.08] uppercase">Tonkpi</p>
        </Container>

        <Container>
          <div className="flex flex-col gap-3 border-t border-white/15 py-7 font-mono text-[10.5px] tracking-[0.1em] text-white/65 uppercase md:flex-row md:items-center md:justify-between">
            <p>© {yearsLabel} Festival Tonkpi Nihidaley — Arts et culture Dan</p>
            <p className="flex items-center gap-1.5">
              <Icon icon="solar:map-point-linear" aria-hidden className="size-3.5" />
              Man, région du Tonkpi, Côte d&apos;Ivoire
            </p>
          </div>
        </Container>
      </footer>
    </EditionThemeScope>
  );
}
