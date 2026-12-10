import type { PressArticle, PressDocument } from "@/types";

/**
 * Revue de presse. Titres exacts et liens directs à retrouver (étape 7) :
 * seuls les médias sources sont confirmés à ce jour.
 */
export const pressArticles: PressArticle[] = [
  {
    id: "press-2017-abidjan-net",
    title: "Article sur la 1re édition du Festival Tonkpi Nihidaley",
    outlet: "Abidjan.net",
    editionYear: 2017,
    status: "to-document",
  },
  {
    id: "press-2018-abidjan-net",
    title: "Article sur la 2e édition du Festival Tonkpi Nihidaley",
    outlet: "Abidjan.net",
    editionYear: 2018,
    status: "to-document",
  },
  {
    id: "press-2019-journal-du-faso",
    title: "Article sur la 3e édition du Festival Tonkpi Nihidaley",
    outlet: "Journal du Faso",
    editionYear: 2019,
    status: "to-document",
  },
];

/** Documents téléchargeables (dossier de presse, logos...) : à fournir. */
export const pressDocuments: PressDocument[] = [];
