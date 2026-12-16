"use client";

import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { AppLink } from "@/components/common/AppLink";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";
import { NavLinks } from "./NavLinks";
import { OrdinalText } from "@/components/common/OrdinalText";

interface SiteHeaderProps {
  /** Toutes les entrées du menu (menu plein écran). */
  items: NavItem[];
  /** Bouton d'action principal (ex. « Participer »). */
  cta?: NavItem;
  /** Ligne d'information sous le menu mobile, ex. « 9e édition · Culture et Communication ». */
  menuNote?: string;
}

const desktopLink =
  "group relative py-1 font-mono text-[11.5px] tracking-[0.04em] whitespace-nowrap uppercase opacity-80 transition-opacity hover:opacity-100 data-[active]:opacity-100 xl:text-[12px] xl:tracking-[0.06em] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 data-[active]:after:scale-x-100";

/**
 * En-tête fixe crème (flou au défilement). Sur l'accueil, il est transparent au-dessus du
 * hero coupé en deux : logo et menu en blanc sur l'aplat vert, actions sur le fond crème
 * (voir `.site-header` dans globals.css). Barre de progression orange en haut.
 */
export function SiteHeader({ items, cta, menuNote }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const primaryItems = items.filter((item) => item.primary);
  const menuItems = items.filter((item) => !item.highlight);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 bg-background/90 text-brand shadow-[0_1px_0_0_var(--border)] backdrop-blur-md transition-[background-color,box-shadow,padding] duration-500 dark:text-foreground",
        scrolled ? "py-3" : "py-4 md:py-5",
      )}
    >
      <span
        aria-hidden
        className="absolute top-0 left-0 h-[3px] origin-left bg-laterite-400 transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
      <div className="mx-auto flex max-w-wide items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <div className="site-header-start flex items-center gap-10 xl:gap-14">
          <AppLink href="/" aria-label="Festival Tonkpi Nihidaley, accueil" className="shrink-0">
            <Logo tone="current" className="[&_svg]:size-9 md:[&_svg]:size-10" />
          </AppLink>

          <nav aria-label="Navigation principale" className="hidden xl:block">
            <NavLinks items={primaryItems} className="flex items-center gap-7" linkClassName={desktopLink} />
          </nav>
        </div>

        <div className="site-header-end flex items-center gap-1.5 sm:gap-3">
          <ThemeToggle />
          <span aria-hidden className="hidden h-5 w-px bg-current opacity-20 sm:block" />
          {cta && (
            <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
              <AppLink href={cta.href}>
                {cta.label}
                <Icon icon="solar:arrow-right-linear" aria-hidden />
              </AppLink>
            </Button>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="Ouvrir le menu" className="border-0 text-current hover:bg-current/10">
                <Icon icon="solar:hamburger-menu-linear" aria-hidden className="size-5" />
                <span className="hidden md:inline">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="tone-dark w-full border-none bg-background p-0 text-foreground sm:max-w-md [&>button]:top-6 [&>button]:right-6 [&>button]:text-white"
            >
              <div className="relative flex h-full flex-col overflow-y-auto px-8 pt-6 pb-8">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Toutes les rubriques du site du festival</SheetDescription>
                <Logo tone="light" className="mb-10" />
                <p className="eyebrow mb-4 flex items-center gap-3">
                  <span aria-hidden className="h-px w-8 bg-current" />
                  Navigation
                </p>
                <nav aria-label="Menu complet">
                  <NavLinks
                    items={menuItems}
                    onNavigate={() => setOpen(false)}
                    className="flex flex-col"
                    linkClassName="group flex items-center justify-between border-b border-border py-3 font-display text-3xl tracking-[0.01em] text-white/85 uppercase transition-colors hover:text-laterite-400 data-[active]:text-laterite-400"
                  />
                </nav>
                {cta && (
                  <Button asChild variant="light" size="lg" className="mt-8 self-start">
                    <AppLink href={cta.href} onClick={() => setOpen(false)}>
                      {cta.label}
                      <Icon icon="solar:arrow-right-linear" aria-hidden />
                    </AppLink>
                  </Button>
                )}
                {menuNote && (
                  <p className="mt-6 font-mono text-[11px] tracking-[0.08em] text-white/70 uppercase">
                    <OrdinalText text={menuNote} />
                  </p>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
