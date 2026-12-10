import type { CultureChapter, CultureTopic, ImageAsset, Region, TouristSite } from "@/types";
import { photoAt } from "./photos.ts";

/**
 * Photos des sites touristiques : Wikimedia Commons, licences libres (crédit obligatoire).
 * Fichiers dans public/images/destination/ ; pages sources listées dans public/images/destination/SOURCES.md.
 */
const destination = (file: string, alt: string, width: number, height: number, credit: string, focalPoint?: string): ImageAsset => ({
  src: `/images/destination/${file}.jpg`, alt, width, height, credit, focalPoint,
});
export const DESTINATION = {
  dentDeMan: destination("dent-de-man", "La Dent de Man dominant la forêt", 1600, 1067, "Milequem Diarassouba · Wikimedia Commons · CC BY-SA 4.0"),
  vueDepuisLaDent: destination("vue-depuis-la-dent-de-man", "La ville de Man et ses montagnes vues depuis la Dent de Man", 1600, 1205, "NricDon · Wikimedia Commons · CC BY-SA 4.0"),
  montTonkpi: destination("mont-tonkpi", "Les pentes boisées du mont Tonkpi", 900, 1600, "Bayal · Wikimedia Commons · CC BY-SA 4.0", "50% 30%"),
  cascade: destination("cascade-man", "Les chutes d'eau de la cascade de Man, en pleine forêt", 1600, 1200, "Yasield · Wikimedia Commons · CC0"),
  pontsDeLianes: destination("ponts-de-lianes", "Le pont de lianes de Lieupleu, près de Danané", 1600, 1067, "Drorita · Wikimedia Commons · CC BY-SA 4.0"),
  montNimba: destination("mont-nimba", "Les forêts d'altitude du mont Nimba", 1600, 1067, "Yakoo1986 · Wikimedia Commons · CC BY-SA 4.0"),
  singes: destination("foret-des-singes", "Un singe dans la végétation, à Man", 1600, 720, "Zonhgrace59 · Wikimedia Commons · CC BY 4.0", "55% 50%"),
} satisfies Record<string, ImageAsset>;

/** Patrimoine Dan (expositions, page Culture Dan) : Wikimedia Commons, voir public/images/patrimoine/SOURCES.md. */
const patrimoine = (file: string, alt: string, width: number, height: number, credit: string, focalPoint?: string): ImageAsset => ({
  src: `/images/patrimoine/${file}.jpg`, alt, width, height, credit, focalPoint,
});
export const PATRIMOINE = {
  masqueSculpte: patrimoine("masque-dan-sculpte", "Masque Dan sculpté en bois, fin du XIXe ou début du XXe siècle", 984, 1600, "Zythème · Wikimedia Commons · CC0", "50% 30%"),
  villageZadepleu: patrimoine("village-zadepleu", "Le village de Zadepleu vu du ciel, entre champs et forêt", 1067, 1600, "Sahi Tia · Wikimedia Commons · CC BY-SA 4.0", "50% 45%"),
  masquesDanMan: patrimoine("masques-dan-man", "Passage de masques Dan dans une rue de Man", 1600, 1067, "Dadrik · Wikimedia Commons · CC BY-SA 4.0"),
  masqueRites: patrimoine("masques-dan-rites", "Masque Dan orné de grelots, objet rituel", 1200, 1600, "Soldat rose wikilove · Wikimedia Commons · CC BY-SA 4.0", "50% 35%"),
  pagneDan: patrimoine("pagne-dan", "Habitants vêtus du pagne traditionnel Yacouba aux motifs bleus et blancs", 1024, 681, "Neverdie225 · Wikimedia Commons · CC BY-SA 4.0"),
} satisfies Record<string, ImageAsset>;

/**
 * Contenus de la page « Culture Dan ».
 *
 * Textes de synthèse rédigés pour le site (statut « draft ») : ils restent volontairement
 * généraux et doivent être relus par le comité culturel et les autorités coutumières
 * avant publication. Les images seront ajoutées à l'étape 7 (public/images/culture).
 */

export const region: Region = {
  name: "Tonkpi",
  capital: "Man",
  country: "Côte d'Ivoire",
  departments: ["Man", "Biankouma", "Danané", "Sipilou", "Zouan-Hounien"],
  intro: [
    "À l'ouest de la Côte d'Ivoire, aux confins de la Guinée et du Liberia, la région du Tonkpi est le pays des dix-huit montagnes. Son relief, ses forêts et ses cascades en font l'un des paysages les plus spectaculaires du pays.",
    "Man, son chef-lieu, est surnommée la « ville aux dix-huit montagnes ». La région est le cœur du pays Dan, dont les traditions, les masques et l'artisanat sont connus bien au-delà des frontières ivoiriennes.",
  ],
  status: "draft",
};

export const cultureTopics: CultureTopic[] = [
  {
    key: "histoire",
    title: "Histoire du peuple Dan",
    icon: "solar:history-linear",
    intro: "Un peuple mandé des montagnes de l'Ouest, entre Côte d'Ivoire, Liberia et Guinée.",
    body: [
      "Les Dan, également appelés Yacouba en Côte d'Ivoire, appartiennent au groupe des peuples mandé du Sud. Ils vivent principalement dans l'ouest montagneux de la Côte d'Ivoire, ainsi qu'au Liberia et en Guinée voisins.",
      "Leur organisation sociale s'articule autour du village, du lignage et des autorités coutumières, garantes des règles communes et de la transmission des savoirs.",
    ],
    images: [PATRIMOINE.masquesDanMan, PATRIMOINE.pagneDan],
    sources: [],
    status: "draft",
  },
  {
    key: "traditions",
    title: "Traditions et transmission",
    icon: "solar:book-bookmark-linear",
    intro: "Une culture orale vivante, transmise de génération en génération.",
    body: [
      "Contes, proverbes, chants et récits fondateurs portent la mémoire collective. Les cérémonies rythment la vie du village et marquent les grandes étapes de l'existence.",
      "Le festival offre une scène à ces traditions et favorise leur transmission auprès des plus jeunes.",
    ],
    images: [photoAt("2017-chefs-coutumiers", "culture/traditions/2017-chefs-coutumiers.jpg"), photoAt("2019-notables", "culture/traditions/2019-notables.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "masques",
    title: "Les masques Dan",
    icon: "solar:mask-happly-linear",
    intro: "Des chefs-d'œuvre de la sculpture africaine, présents dans les grands musées du monde.",
    body: [
      "Chez les Dan, le masque n'est pas un simple objet : il incarne un esprit et remplit une fonction dans la société. Certains éduquent, d'autres divertissent, arbitrent ou accompagnent les cérémonies.",
      "La finesse des masques Dan, leurs visages ovales aux traits épurés, a fait leur renommée internationale. Le festival les présente dans le respect des règles coutumières qui encadrent leurs sorties.",
    ],
    highlights: ["Masques de cérémonie", "Masques danseurs", "Échassiers", "Respect des règles coutumières"],
    images: [photoAt("2019-defile-masques", "culture/masques/2019-defile-masques.jpg"), photoAt("2026-passage-masque", "culture/masques/2026-passage-masque.jpg"), photoAt("2017-masque-echasses", "culture/masques/2017-masque-echasses.jpg", "50% 25%"), photoAt("2017-masque-ceremonie", "culture/masques/2017-masque-ceremonie.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "danse",
    title: "La danse",
    icon: "solar:running-round-linear",
    intro: "Échassiers, jongleurs et danses de masques : un art spectaculaire.",
    body: [
      "La région de Man est célèbre pour ses danses acrobatiques, notamment les danseurs sur échasses et les jongleurs, dont les performances impressionnent les visiteurs.",
      "Les spectacles de danses traditionnelles occupent une place centrale dans la programmation du festival.",
    ],
    images: [photoAt("2017-danse-femmes", "culture/danse/2017-danse-femmes.jpg"), photoAt("2026-danse-lancement", "culture/danse/2026-danse-lancement.jpg"), photoAt("2019-accueil-danse", "culture/danse/2019-accueil-danse.jpg"), photoAt("2017-danse-nocturne", "culture/danse/2017-danse-nocturne.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "musique",
    title: "La musique",
    icon: "solar:music-note-2-linear",
    intro: "Tambours, chants et instruments traditionnels accompagnent chaque moment de la vie.",
    body: [
      "La musique accompagne les sorties de masques, les travaux collectifs, les fêtes et les cérémonies. Percussions et chants polyphoniques en sont les piliers.",
      "Sur la scène du festival, les ensembles traditionnels côtoient les artistes contemporains, du concert au slam.",
    ],
    images: [photoAt("2021-musiciens", "culture/musique/2021-musiciens.jpg"), photoAt("2017-danseurs-percussions", "culture/musique/2017-danseurs-percussions.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "villages",
    title: "Les villages",
    icon: "solar:home-smile-angle-linear",
    intro: "Le village, cœur de la vie sociale et gardien des traditions.",
    body: [
      "Nichés au pied des montagnes ou en lisière de forêt, les villages du Tonkpi organisent la vie collective autour des chefferies et des familles.",
      "Le festival invite les visiteurs à découvrir cet art de vivre à travers des visites et des rencontres.",
    ],
    images: [PATRIMOINE.villageZadepleu, DESTINATION.vueDepuisLaDent],
    sources: [],
    status: "draft",
  },
  {
    key: "gastronomie",
    title: "La gastronomie",
    icon: "solar:chef-hat-linear",
    intro: "Une cuisine de terroir, généreuse et parfumée.",
    body: [
      "Le riz occupe une place essentielle dans l'alimentation de la région, accompagné de sauces préparées avec les produits du terroir.",
      "Le village gastronomique du festival permet de découvrir ces saveurs et le savoir-faire des cuisinières et cuisiniers locaux.",
    ],
    images: [photoAt("2017-offrandes", "culture/gastronomie/2017-offrandes.jpg"), photoAt("2021-cafe-montagnes", "culture/gastronomie/2021-cafe-montagnes.jpg"), photoAt("2021-degustation", "culture/gastronomie/2021-degustation.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "vetements",
    title: "Vêtements et parures",
    icon: "solar:t-shirt-linear",
    intro: "Étoffes, parures et costumes de cérémonie.",
    body: [
      "Tissages, étoffes teintes, raphia et parures composent les tenues de fête et de cérémonie. Les costumes des masques sont eux-mêmes de véritables créations.",
      "Le festival met à l'honneur les artisans et créateurs qui perpétuent et réinventent ces savoir-faire.",
    ],
    images: [photoAt("2017-tenues-dan", "culture/vetements/2017-tenues-dan.jpg"), photoAt("2019-ambiance", "culture/vetements/2019-ambiance.jpg"), photoAt("2017-coiffes-plumes", "culture/vetements/2017-coiffes-plumes.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "croyances",
    title: "Croyances et spiritualité",
    icon: "solar:moon-stars-linear",
    intro: "Un monde où la forêt, les ancêtres et les esprits dialoguent avec les vivants.",
    body: [
      "La spiritualité Dan accorde une grande place à la forêt et aux esprits, que les masques rendent présents parmi les hommes.",
      "Ces dimensions sont abordées avec respect, en lien avec les autorités coutumières.",
    ],
    images: [PATRIMOINE.masqueRites, PATRIMOINE.masqueSculpte],
    sources: [],
    status: "draft",
  },
  {
    key: "fetes",
    title: "Fêtes et cérémonies",
    icon: "solar:confetti-linear",
    intro: "Des temps forts qui rassemblent toute la communauté.",
    body: [
      "Fêtes agricoles, funérailles, initiations et réjouissances collectives rythment l'année et donnent lieu aux sorties de masques, aux danses et aux chants.",
      "Le Festival Tonkpi Nihidaley prolonge cet esprit de rassemblement à l'échelle de toute la région.",
    ],
    images: [photoAt("2019-scene-festival", "culture/fetes/2019-scene-festival.jpg"), photoAt("2019-concert-nuit", "culture/fetes/2019-concert-nuit.jpg"), photoAt("2019-miss", "culture/fetes/2019-miss.jpg")],
    sources: [],
    status: "draft",
  },
  {
    key: "montagnes",
    title: "Les montagnes de Man",
    icon: "solar:mountains-linear",
    intro: "Le pays des dix-huit montagnes.",
    body: [
      "La Dent de Man, le mont Tonkpi et les nombreux sommets qui entourent la ville composent un paysage unique en Côte d'Ivoire, propice à la randonnée.",
      "Au nord-ouest, le mont Nimba, aux confins de la Guinée, abrite une réserve naturelle inscrite au patrimoine mondial de l'UNESCO.",
    ],
    images: [DESTINATION.dentDeMan, DESTINATION.vueDepuisLaDent, DESTINATION.montNimba],
    sources: [],
    status: "draft",
  },
  {
    key: "foret",
    title: "La forêt",
    icon: "solar:leaf-linear",
    intro: "Forêts sacrées et biodiversité exceptionnelle.",
    body: [
      "Les forêts du Tonkpi sont des réservoirs de biodiversité et des lieux chargés de sens. Certaines sont sacrées et protégées par la tradition.",
      "Préserver ce patrimoine naturel fait partie des objectifs du festival depuis sa création.",
    ],
    images: [DESTINATION.singes, DESTINATION.cascade],
    sources: [],
    status: "draft",
  },
  {
    key: "sites",
    title: "Sites touristiques",
    icon: "solar:map-point-favourite-linear",
    intro: "Cascades, sommets, ponts de lianes et forêts sacrées.",
    body: [
      "Le Tonkpi offre une grande diversité de sites : sommets, cascades, ponts de lianes et villages traditionnels. Le festival propose des randonnées et des visites pour les découvrir.",
    ],
    images: [DESTINATION.pontsDeLianes, DESTINATION.cascade, DESTINATION.dentDeMan],
    sources: [],
    status: "draft",
  },
];

/** Sites touristiques du Tonkpi (descriptions à valider, sans chiffres non sourcés). */
export const touristSites: TouristSite[] = [
  {
    id: "dent-de-man",
    name: "La Dent de Man",
    locality: "Man",
    kind: "montagne",
    description: "Sommet emblématique à la silhouette de molaire, symbole de la ville et but de randonnée.",
    image: DESTINATION.dentDeMan,
    status: "draft",
  },
  {
    id: "mont-tonkpi",
    name: "Le mont Tonkpi",
    locality: "Man",
    kind: "montagne",
    description: "Le sommet qui a donné son nom à la région, offrant un panorama sur les montagnes environnantes.",
    image: DESTINATION.montTonkpi,
    status: "draft",
  },
  {
    id: "cascade-man",
    name: "La cascade de Man",
    locality: "Man",
    kind: "cascade",
    description: "Une chute d'eau en pleine forêt, accessible depuis la ville.",
    image: DESTINATION.cascade,
    status: "draft",
  },
  {
    id: "ponts-de-lianes",
    name: "Les ponts de lianes",
    locality: "Région de Danané",
    kind: "pont",
    description: "Des ponts suspendus tressés en lianes, prouesses d'ingénierie traditionnelle entourées de légendes.",
    image: DESTINATION.pontsDeLianes,
    status: "draft",
  },
  {
    id: "mont-nimba",
    name: "Le mont Nimba",
    locality: "Sipilou, frontière guinéenne",
    kind: "montagne",
    description: "Réserve naturelle intégrale inscrite au patrimoine mondial de l'UNESCO, partagée avec la Guinée.",
    image: DESTINATION.montNimba,
    status: "draft",
  },
  {
    id: "foret-des-singes",
    name: "La forêt des singes sacrés",
    locality: "Man",
    kind: "foret",
    description: "Une forêt où les singes sont protégés par la tradition, au contact des habitants.",
    image: DESTINATION.singes,
    status: "draft",
  },
];

/** Organisation éditoriale de la page Culture Dan, en trois chapitres. */
export const cultureChapters: CultureChapter[] = [
  {
    id: "un-peuple",
    title: "Un peuple",
    intro: "Une histoire, une organisation sociale et une spiritualité transmises de génération en génération.",
    icon: "solar:users-group-rounded-linear",
    topicKeys: ["histoire", "traditions", "croyances", "villages"],
  },
  {
    id: "des-arts",
    title: "Des arts vivants",
    intro: "Masques, danses, musiques, parures et saveurs : un patrimoine qui se vit et se partage.",
    icon: "solar:mask-happly-linear",
    topicKeys: ["masques", "danse", "musique", "vetements", "fetes", "gastronomie"],
  },
  {
    id: "une-terre",
    title: "Une terre",
    intro: "Les montagnes de Man, la forêt et des sites naturels d'exception.",
    icon: "solar:mountains-linear",
    topicKeys: ["montagnes", "foret", "sites"],
  },
];
