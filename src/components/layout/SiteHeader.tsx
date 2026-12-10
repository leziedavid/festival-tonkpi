"use client";

import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { AppLink } from "@/components/common/AppLink";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { MotifBand, MotifPattern } from "@/components/common/Motif";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";
import { NavLinks } from "./NavLinks";
import { OrdinalText } from "@/components/common/OrdinalText";

interface SiteHeaderProps {
  /** Toutes les entrées du menu (menu plein écran). */
  items: NavItem[];
  /** Bouton d'action principal (ex. « Participer »). */
  cta?: NavItem;
  /** Ligne d'information sous le menu mobile, ex. « 9e édition · Culture et Communication ». */
  menuNote?: string;
}

const desktopLink =
  "relative px-3 py-2 text-[0.8125rem] font-semibold tracking-wide text-kola-50/80 transition-colors hover:text-kola-50 data-[active]:text-kola-50 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-ocre-400 after:transition-transform after:duration-300 hover:after:scale-x-100 data-[active]:after:scale-x-100";

/**
 * En-tête fixe : transparent sur le hero, verre sombre au défilement.
 * Grand écran : liens principaux + menu complet ; mobile : menu plein écran accessible
 * (Radix Dialog : piège du focus, Échap, retour du focus au bouton).
 */
export function SiteHeader({ items, cta, menuNote }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const primaryItems = items.filter((item) => item.primary);
  const menuItems = items.filter((item) => !item.highlight);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-premium",
        scrolled ? "bg-kola-950/85 py-2.5 shadow-lift backdrop-blur-xl dark:bg-[#1a1a1a]/90" : "bg-transparent py-4 md:py-6",
      )}
    >
      <div className="mx-auto flex max-w-wide items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <AppLink href="/" aria-label="Festival Tonkpi Nihidaley, accueil" className="shrink-0 rounded-md">
          <Logo tone="light" />
        </AppLink>

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <NavLinks items={primaryItems} className="flex items-center" linkClassName={desktopLink} />
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {cta && (
            <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
              <AppLink href={cta.href}>
                <Icon icon="solar:ticket-bold" aria-hidden />
                {cta.label}
              </AppLink>
            </Button>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="glass" size="sm" aria-label="Ouvrir le menu">
                <Icon icon="solar:hamburger-menu-linear" aria-hidden className="size-5" />
                <span className="hidden md:inline">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="tone-dark w-full border-none bg-background p-0 text-foreground sm:max-w-md [&>button]:top-6 [&>button]:right-6 [&>button]:text-kola-50"
            >
              <MotifPattern variant="losanges" fade="bottom" className="opacity-[0.06]" />
              <div className="relative flex h-full flex-col overflow-y-auto px-8 pt-6 pb-8">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Toutes les rubriques du site du festival</SheetDescription>
                <Logo tone="light" className="mb-10" />
                <nav aria-label="Menu complet">
                  <NavLinks
                    items={menuItems}
                    onNavigate={() => setOpen(false)}
                    className="flex flex-col"
                    linkClassName="group flex items-center justify-between border-b border-border py-3.5 font-display text-2xl text-kola-50/85 transition-colors hover:text-ocre-300 data-[active]:text-ocre-300"
                  />
                </nav>
                {cta && (
                  <Button asChild variant="gold" size="lg" className="mt-8">
                    <AppLink href={cta.href} onClick={() => setOpen(false)}>
                      <Icon icon="solar:ticket-bold" aria-hidden />
                      {cta.label}
                    </AppLink>
                  </Button>
                )}
                {menuNote && <p className="mt-6 text-sm text-muted-foreground"><OrdinalText text={menuNote} /></p>}
              </div>
              <MotifBand className="absolute inset-x-0 bottom-0" height={8} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
