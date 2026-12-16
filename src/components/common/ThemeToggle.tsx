"use client";

import { Icon } from "@iconify/react";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  // Pas de transition pendant la bascule (évite les fondus de couleurs parasites).
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(style);
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  window.getComputedStyle(document.body);
  setTimeout(() => style.remove(), 1);
}

/** Le thème courant est lu sur la classe de <html> (posée par le script d'initialisation). */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const readTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");
const readServerTheme = (): Theme | null => null;

/** Bascule mode clair / mode sombre, mémorisée dans le navigateur et synchronisée entre onglets. */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, readServerTheme);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY || (event.newValue !== "dark" && event.newValue !== "light")) return;
      applyTheme(event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isDark = theme === "dark";
  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={toggle}
      aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      aria-pressed={theme === null ? undefined : isDark}
      className={cn("shrink-0 border-0 text-current hover:bg-current/10", className)}
    >
      <Icon
        key={theme ?? "init"}
        icon={isDark ? "solar:moon-bold-duotone" : "solar:sun-bold-duotone"}
        aria-hidden
        className={cn("size-5 animate-in zoom-in duration-300", isDark ? "text-ocre-200" : "text-laterite-400")}
      />
    </Button>
  );
}
