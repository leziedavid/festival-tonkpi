/**
 * Génère un sous-ensemble hors ligne des icônes Solar réellement utilisées.
 *
 * Parcourt `src/` à la recherche de chaînes « solar:nom-icone », puis écrit
 * `src/lib/icons/solar.generated.ts`, chargé une seule fois par <IconRegistry />.
 * Résultat : aucun appel réseau à l'API Iconify et un bundle minimal.
 *
 * Lancé automatiquement avant `dev` et `build` (scripts predev / prebuild).
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import { getIcons } from "@iconify/utils";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "src");
const OUT = join(SRC, "lib/icons/solar.generated.ts");
const PATTERN = /["'`]solar:([a-z0-9-]+)["'`]/g;

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if ([".ts", ".tsx"].includes(extname(path)) && path !== OUT) files.push(path);
  }
  return files;
}

const names = new Set();
for (const file of walk(SRC)) {
  for (const match of readFileSync(file, "utf8").matchAll(PATTERN)) names.add(match[1]);
}

const solar = JSON.parse(
  readFileSync(join(ROOT, "node_modules/@iconify-json/solar/icons.json"), "utf8"),
);
const subset = getIcons(solar, [...names].sort());
const missing = [...names].filter((n) => !subset?.icons[n] && !subset?.aliases?.[n]);
if (missing.length) console.warn(`[icons] Icônes Solar introuvables : ${missing.join(", ")}`);

writeFileSync(
  OUT,
  `/* Fichier généré par scripts/generate-icons.mjs : ne pas modifier à la main. */\n` +
    `import type { IconifyJSON } from "@iconify/react";\n\n` +
    `export const solarIcons: IconifyJSON = ${JSON.stringify(subset)};\n`,
);
console.log(`[icons] ${names.size} icônes Solar générées.`);
