/**
 * Range les images du site par dossier (public/images), à partir des photos de référence
 * de public/images/gallery/<année>. Relancer après avoir ajouté ou remplacé une photo :
 *   node scripts/organize-images.mjs
 * Les copies sont des doublons voulus : chaque dossier contient tout ce que sa rubrique affiche.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, renameSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const ROOT = join(import.meta.dirname, "..", "public", "images");
const g = (id) => join(ROOT, "gallery", id.slice(0, 4), `${id}.jpg`);
const ORIGINALS = join(ROOT, "..", "..", "archives-photos", "originaux");
/**
 * Source d'une copie : l'original non recompressé quand il existe et ne dépasse pas 1600 px
 * (meilleure netteté pour les bannières), sinon la photo de référence.
 */
async function sourceOf(id) {
  const original = join(ORIGINALS, id.slice(0, 4), `${id}.jpg`);
  if (!existsSync(original)) return g(id);
  const { width = 0, height = 0 } = await sharp(original).metadata();
  return Math.max(width, height) <= 1600 ? original : g(id);
}

/** Destination (relative à public/images) → photo de référence (identifiant de gallery). */
export const COPIES = {
  // Couvertures des actualités : actualites/<slug>.jpg
  "actualites/ouverture-9e-edition-colloque-centre-bethanie.jpg": "2026-colloque",
  "actualites/theme-9e-edition-culture-et-communication.jpg": "2026-danse-lancement",
  "actualites/le-site-officiel-memoire-du-festival.jpg": "2017-masque-echasses",
  "actualites/retour-8e-edition-alliances-interethniques.jpg": "2025-lancement",
  "actualites/7e-edition-fonds-100-millions-jeunes.jpg": "2024-masque-echassier",
  "actualites/6e-edition-culture-et-tourisme.jpg": "2023-masque-colloque",
  "actualites/5e-edition-gastronomie-beaute-et-mode.jpg": "2022-concours-beaute",
  // Bannières d'édition : editions/<année>/banniere.jpg
  "editions/2017/banniere.jpg": "2017-danseurs-percussions",
  "editions/2018/banniere.jpg": "2018-benevole-0555",
  "editions/2019/banniere.jpg": "2019-defile-masques",
  "editions/2021/banniere.jpg": "2021-musiciens",
  "editions/2022/banniere.jpg": "2022-concours-beaute",
  "editions/2023/banniere.jpg": "2023-officiels",
  "editions/2024/banniere.jpg": "2024-lancement",
  "editions/2025/banniere.jpg": "2025-allocution",
  "editions/2026/banniere.jpg": "2026-danse-lancement",
  // Diaporama d'accueil et diptyque
  "banners/accueil/01.jpg": "2019-defile-masques",
  "banners/accueil/02.jpg": "2017-danse-femmes",
  "banners/accueil/03.jpg": "2017-danseurs-percussions",
  "banners/festival/diptyque-1.jpg": "2017-masque-echasses",
  "banners/festival/diptyque-2.jpg": "2019-accueil-danse",
  // En-têtes de page
  "banners/pages/editions.jpg": "2017-danseurs-percussions",
  "banners/pages/programme.jpg": "2019-defile-masques",
  "banners/pages/business-forum.jpg": "2023-officiels",
  "banners/pages/expositions.jpg": "2023-cafe-cacao",
  "banners/pages/participer.jpg": "2018-benevole-0632",
  "banners/pages/presse.jpg": "2026-mabri",
  "banners/pages/galerie.jpg": "2017-danse-femmes",
  "banners/pages/culture-dan.jpg": "2017-danse-femmes",
  "banners/pages/le-festival.jpg": "2018-benevole-0555",
  "banners/pages/contact.jpg": "2023-remise-dons",
  // Initiateur
  "initiator/portrait.jpg": "2026-mabri",
  // Culture Dan : culture/<rubrique>/<photo>.jpg
  "culture/traditions/2017-chefs-coutumiers.jpg": "2017-chefs-coutumiers",
  "culture/traditions/2019-notables.jpg": "2019-notables",
  "culture/masques/2019-defile-masques.jpg": "2019-defile-masques",
  "culture/masques/2026-passage-masque.jpg": "2026-passage-masque",
  "culture/masques/2017-masque-echasses.jpg": "2017-masque-echasses",
  "culture/masques/2017-masque-ceremonie.jpg": "2017-masque-ceremonie",
  "culture/masques/2026-masques-danse.jpg": "2026-masques-danse",
  "culture/danse/2017-danse-femmes.jpg": "2017-danse-femmes",
  "culture/danse/2026-danse-lancement.jpg": "2026-danse-lancement",
  "culture/danse/2019-accueil-danse.jpg": "2019-accueil-danse",
  "culture/danse/2017-danse-nocturne.jpg": "2017-danse-nocturne",
  "culture/musique/2021-musiciens.jpg": "2021-musiciens",
  "culture/musique/2017-danseurs-percussions.jpg": "2017-danseurs-percussions",
  "culture/gastronomie/2017-offrandes.jpg": "2017-offrandes",
  "culture/gastronomie/2021-cafe-montagnes.jpg": "2021-cafe-montagnes",
  "culture/gastronomie/2021-degustation.jpg": "2021-degustation",
  "culture/vetements/2017-tenues-dan.jpg": "2017-tenues-dan",
  "culture/vetements/2019-ambiance.jpg": "2019-ambiance",
  "culture/vetements/2017-coiffes-plumes.jpg": "2017-coiffes-plumes",
  "culture/fetes/2019-scene-festival.jpg": "2019-scene-festival",
  "culture/fetes/2019-concert-nuit.jpg": "2019-concert-nuit",
  "culture/fetes/2019-miss.jpg": "2019-miss",
  // Page Presse : trois photos par édition.
  "presse/2017/2017-masque-echasses.jpg": "2017-masque-echasses",
  "presse/2017/2017-danse-femmes.jpg": "2017-danse-femmes",
  "presse/2017/2017-offrandes.jpg": "2017-offrandes",
  "presse/2018/2018-visite-officielle.jpg": "2018-visite-officielle",
  "presse/2018/2018-benevole-0538.jpg": "2018-benevole-0538",
  "presse/2018/2018-conference.jpg": "2018-conference",
  "presse/2019/2019-defile-masques.jpg": "2019-defile-masques",
  "presse/2019/2019-stands.jpg": "2019-stands",
  "presse/2019/2019-miss.jpg": "2019-miss",
  "presse/2021/2021-musiciens.jpg": "2021-musiciens",
  "presse/2021/2021-forum.jpg": "2021-forum",
  "presse/2021/2021-degustation.jpg": "2021-degustation",
  "presse/2022/2022-plats-dan.jpg": "2022-plats-dan",
  "presse/2022/2022-concours-beaute.jpg": "2022-concours-beaute",
  "presse/2022/2022-colloque.jpg": "2022-colloque",
  "presse/2023/2023-cafe-cacao.jpg": "2023-cafe-cacao",
  "presse/2023/2023-officiels.jpg": "2023-officiels",
  "presse/2023/2023-remise-dons.jpg": "2023-remise-dons",
  "presse/2024/2024-lancement.jpg": "2024-lancement",
  "presse/2024/2024-allocution.jpg": "2024-allocution",
  "presse/2024/2024-dons.jpg": "2024-dons",
  "presse/2025/2025-lancement.jpg": "2025-lancement",
  "presse/2025/2025-allocution.jpg": "2025-allocution",
  "presse/2026/2026-colloque.jpg": "2026-colloque",
  "presse/2026/2026-masques-danse.jpg": "2026-masques-danse",
  "presse/2026/2026-passage-masque.jpg": "2026-passage-masque",
  // Page Expositions : couvertures des villages et photos des stands.
  "villages/village-festival.jpg": "2017-chapiteaux",
  "villages/marche-artisanal.jpg": "2019-stands",
  "villages/village-gastronomique.jpg": "2022-plats-dan",
  "exhibitions/stands/2018-visite-officielle.jpg": "2018-visite-officielle",
  "exhibitions/stands/2019-stands.jpg": "2019-stands",
  "exhibitions/stands/2023-cafe-cacao.jpg": "2023-cafe-cacao",
  "exhibitions/stands/2021-cafe-montagnes.jpg": "2021-cafe-montagnes",
  "exhibitions/stands/2021-degustation.jpg": "2021-degustation",
  "exhibitions/stands/2017-natte-tressee.jpg": "2017-natte-tressee",
  "exhibitions/stands/2017-ignames.jpg": "2017-ignames",
  "exhibitions/stands/2017-bananes.jpg": "2017-bananes",
  "exhibitions/stands/2017-corbeille-terroir.jpg": "2017-corbeille-terroir",
  "exhibitions/stands/2022-plats-dan.jpg": "2022-plats-dan",
};

/** 1. Photos ajoutées en grand format : optimisées sur place (max 1600 px), original mis de côté. */
async function optimizeLargeOriginals() {
  for (const year of readdirSync(join(ROOT, "gallery"))) {
    const dir = join(ROOT, "gallery", year);
    if (!statSync(dir).isDirectory()) continue;
    for (const file of readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f))) {
      const path = join(dir, file);
      const { width = 0, height = 0 } = await sharp(path).metadata();
      if (Math.max(width, height) <= 1600 && statSync(path).size < 600_000) continue;
      const keep = join(ROOT, "..", "..", "archives-photos", "originaux", year, file);
      mkdirSync(dirname(keep), { recursive: true });
      if (!existsSync(keep)) renameSync(path, keep);
      await sharp(keep).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, progressive: true, mozjpeg: true }).toFile(path);
      console.log("optimisée :", `gallery/${year}/${file}`);
    }
  }
}

/** 2. Bénévoles : benevoles/<année>/ reçoit toutes les photos « <année>-benevole-* ». */
function collectVolunteers() {
  for (const year of readdirSync(join(ROOT, "gallery"))) {
    const dir = join(ROOT, "gallery", year);
    if (!statSync(dir).isDirectory()) continue;
    for (const file of readdirSync(dir).filter((f) => f.includes("-benevole-"))) {
      const target = join(ROOT, "benevoles", year, file.replace(`${year}-`, ""));
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join(dir, file), target);
    }
  }
}

await optimizeLargeOriginals();
collectVolunteers();
for (const [target, id] of Object.entries(COPIES)) {
  const dest = join(ROOT, target);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(await sourceOf(id), dest);
}
// 3. Image de partage (OpenGraph / Twitter) : 1200 × 630, tirée de l'aperçu du site
//    (archives-photos/partage/apercu-site.webp), recadrée à gauche pour garder le titre.
const OG_SOURCE = join(ROOT, "..", "..", "archives-photos", "partage", "apercu-site.webp");
mkdirSync(join(ROOT, "og"), { recursive: true });
await sharp(OG_SOURCE).resize(1200, 630, { fit: "cover", position: "left" }).jpeg({ quality: 86, mozjpeg: true }).toFile(join(ROOT, "og", "default.jpg"));
console.log(`${Object.keys(COPIES).length} copies rangées, bénévoles et image de partage à jour.`);
