"use client";

import { addCollection } from "@iconify/react";
import { solarIcons } from "./solar.generated";

/*
 * Enregistre les icônes Solar à l'évaluation du module (client et SSR),
 * avant le premier rendu : <Icon icon="solar:..." /> s'affiche sans requête réseau.
 */
addCollection(solarIcons);

export function IconRegistry() {
  return null;
}
