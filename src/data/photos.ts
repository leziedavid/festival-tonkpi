import type { GalleryItem, ImageAsset } from "@/types";

/**
 * Photos publiques des éditions, publiées par la presse ivoirienne (10 au maximum par édition).
 * Généré à partir de la sélection de l'étape 7 (décembre 2026) : chaque photo garde son crédit
 * et l'article d'origine. L'accord des médias reste à confirmer par le comité.
 * Pour remplacer une photo par un original HD, garder son identifiant : tout le site suit.
 */
export interface EditionPhoto extends GalleryItem {
  year: number;
  /** Événement photographié (légende). */
  event: string;
  /** Article où la photo a été publiée (absent pour les photos fournies par le comité). */
  sourceUrl?: string;
}

export const photos: EditionPhoto[] = [
  {
    id: "2017-masque-echasses",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-masque-echasses.jpg", alt: "Masque Dan sur échasses devant le public, à Man", width: 720, height: 1084, credit: "Abidjan.net" },
    caption: "Masque Dan sur échasses devant le public, à Man",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2017-danse-femmes",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-danse-femmes.jpg", alt: "Danseuses en pagne Dan rayé lors de la cérémonie d'ouverture", width: 1271, height: 768, credit: "Abidjan.net" },
    caption: "Danseuses en pagne Dan rayé lors de la cérémonie d'ouverture",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2017-danseurs-percussions",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-danseurs-percussions.jpg", alt: "Danseurs et percussionnistes sous les tentes du festival", width: 1304, height: 768, credit: "Abidjan.net" },
    caption: "Danseurs et percussionnistes sous les tentes du festival",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2017-masque-ceremonie",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-masque-ceremonie.jpg", alt: "Un masque traditionnel accueilli par un notable en tenue Dan", width: 720, height: 1080, credit: "Abidjan.net" },
    caption: "Un masque traditionnel accueilli par un notable en tenue Dan",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2017-chefs-coutumiers",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-chefs-coutumiers.jpg", alt: "Chefs coutumiers en tenues traditionnelles", width: 864, height: 1131, credit: "Abidjan.net" },
    caption: "Chefs coutumiers en tenues traditionnelles",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2017-coiffes-plumes",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-coiffes-plumes.jpg", alt: "Groupe de danseurs coiffés de plumes et de bonnets colorés", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Groupe de danseurs coiffés de plumes et de bonnets colorés",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
  },
  {
    id: "2017-danse-nocturne",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-danse-nocturne.jpg", alt: "Danseuse en tenue traditionnelle sur la scène, de nuit", width: 720, height: 630, credit: "Abidjan.net" },
    caption: "Danseuse en tenue traditionnelle sur la scène, de nuit",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2017-tenues-dan",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-tenues-dan.jpg", alt: "Invités vêtus du pagne Dan tissé, rayé noir et blanc", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Invités vêtus du pagne Dan tissé, rayé noir et blanc",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
  },
  {
    id: "2017-offrandes",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-offrandes.jpg", alt: "Corbeille d'ananas portée lors de la présentation des produits du terroir", width: 720, height: 670, credit: "Abidjan.net" },
    caption: "Corbeille d'ananas portée lors de la présentation des produits du terroir",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
  },
  {
    id: "2017-choregraphie",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-choregraphie.jpg", alt: "Chorégraphie de jeunes femmes sur scène", width: 720, height: 290, credit: "Abidjan.net" },
    caption: "Chorégraphie de jeunes femmes sur scène",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2018-lancement-presse",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-lancement-presse.jpg", alt: "Interview devant l'affiche « Tonkpi Nihidaley, festival des arts et de la culture Dan »", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Interview devant l'affiche « Tonkpi Nihidaley, festival des arts et de la culture Dan »",
    event: "Lancement à Abidjan de la 2e édition (2018)",
    sourceUrl: "https://news.abidjan.net/photos/549265-lancement-a-abidjan-de-la-2e-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2018-conference",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-conference.jpg", alt: "Conférence de presse de lancement de la 2e édition", width: 720, height: 440, credit: "Abidjan.net" },
    caption: "Conférence de presse de lancement de la 2e édition",
    event: "Lancement à Abidjan de la 2e édition (2018)",
    sourceUrl: "https://news.abidjan.net/photos/549265-lancement-a-abidjan-de-la-2e-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2018-visite-officielle",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-visite-officielle.jpg", alt: "Visite officielle des stands du festival", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Visite officielle des stands du festival",
    event: "Visite officielle à Man (décembre 2018)",
    sourceUrl: "https://news.abidjan.net/photos/554633-routes-le-gouvernement-envisage-la-rehabilitation-de-la-voirie-de-man-en-2019-indique-le-premier-ministre-amadou-gon-coulibaly",
    tags: ["stands"],
  },
  {
    id: "2018-intervention",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-intervention.jpg", alt: "Intervention lors de la conférence de lancement", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Intervention lors de la conférence de lancement",
    event: "Lancement à Abidjan de la 2e édition (2018)",
    sourceUrl: "https://news.abidjan.net/photos/549265-lancement-a-abidjan-de-la-2e-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2018-questions",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-questions.jpg", alt: "Échanges avec le public lors du lancement", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Échanges avec le public lors du lancement",
    event: "Lancement à Abidjan de la 2e édition (2018)",
    sourceUrl: "https://news.abidjan.net/photos/549265-lancement-a-abidjan-de-la-2e-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2018-public",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-public.jpg", alt: "Journalistes et invités à la conférence de lancement", width: 720, height: 503, credit: "Abidjan.net" },
    caption: "Journalistes et invités à la conférence de lancement",
    event: "Lancement à Abidjan de la 2e édition (2018)",
    sourceUrl: "https://news.abidjan.net/photos/549265-lancement-a-abidjan-de-la-2e-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2018-benevole-0538",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0538.jpg", alt: "L'équipe des bénévoles en tee-shirt du festival, avec un notable en pagne Dan", width: 1040, height: 520, credit: "Bénévoles du festival" },
    caption: "L'équipe des bénévoles en tee-shirt du festival, avec un notable en pagne Dan",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0608",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0608.jpg", alt: "Bénévoles posant avec un masque Dan", width: 1024, height: 768, credit: "Bénévoles du festival" },
    caption: "Bénévoles posant avec un masque Dan",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0555",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0555.jpg", alt: "Un bénévole parmi les groupes en costumes traditionnels", width: 1600, height: 1200, credit: "Bénévoles du festival" },
    caption: "Un bénévole parmi les groupes en costumes traditionnels",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0558",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0558.jpg", alt: "Groupe de bénévoles et de visiteurs devant une cascade", width: 1080, height: 720, credit: "Bénévoles du festival" },
    caption: "Groupe de bénévoles et de visiteurs devant une cascade",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0549",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0549.jpg", alt: "Bénévoles en visite au pied d'une cascade", width: 1200, height: 1600, credit: "Bénévoles du festival" },
    caption: "Bénévoles en visite au pied d'une cascade",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0532",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0532.jpg", alt: "Bénévoles du festival réunis pour un selfie", width: 1200, height: 1600, credit: "Bénévoles du festival" },
    caption: "Bénévoles du festival réunis pour un selfie",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0610",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0610.jpg", alt: "Deux bénévoles badgés du festival", width: 809, height: 1080, credit: "Bénévoles du festival" },
    caption: "Deux bénévoles badgés du festival",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0613",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0613.jpg", alt: "Bénévoles dans les allées du festival", width: 1200, height: 1600, credit: "Bénévoles du festival" },
    caption: "Bénévoles dans les allées du festival",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2018-benevole-0632",
    year: 2018,
    image: { src: "/images/gallery/2018/2018-benevole-0632.jpg", alt: "Bénévoles en randonnée pendant le festival", width: 1600, height: 1200, credit: "Bénévoles du festival" },
    caption: "Bénévoles en randonnée pendant le festival",
    event: "Les bénévoles de la 2e édition (2018)",
    tags: ["benevoles"],
  },
  {
    id: "2019-defile-masques",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-defile-masques.jpg", alt: "Défilé de masques Dan en costumes de fibres et de plumes", width: 1248, height: 832, credit: "Abidjan.net" },
    caption: "Défilé de masques Dan en costumes de fibres et de plumes",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-scene-festival",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-scene-festival.jpg", alt: "La grande scène du Festival Tonkpi Nihidaley à Man", width: 720, height: 405, credit: "Abidjan.net" },
    caption: "La grande scène du Festival Tonkpi Nihidaley à Man",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-accueil-danse",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-accueil-danse.jpg", alt: "Une danseuse accueille les invités en tenue Dan", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Une danseuse accueille les invités en tenue Dan",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-ambiance",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-ambiance.jpg", alt: "Danseurs et notables en tenues traditionnelles", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Danseurs et notables en tenues traditionnelles",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-concert-nuit",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-concert-nuit.jpg", alt: "La scène du festival illuminée pour un concert, de nuit", width: 720, height: 405, credit: "Abidjan.net" },
    caption: "La scène du festival illuminée pour un concert, de nuit",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-miss",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-miss.jpg", alt: "Lauréates du concours de beauté, couronnées et en écharpe", width: 720, height: 405, credit: "Abidjan.net" },
    caption: "Lauréates du concours de beauté, couronnées et en écharpe",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-foule",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-foule.jpg", alt: "Accueil des délégations dans la foule du festival", width: 720, height: 540, credit: "Abidjan.net" },
    caption: "Accueil des délégations dans la foule du festival",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-inauguration",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-inauguration.jpg", alt: "Coupure du ruban inaugural", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Coupure du ruban inaugural",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-notables",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-notables.jpg", alt: "Rencontre entre notables et reines traditionnelles", width: 720, height: 405, credit: "Abidjan.net" },
    caption: "Rencontre entre notables et reines traditionnelles",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
  },
  {
    id: "2019-stands",
    year: 2019,
    image: { src: "/images/gallery/2019/2019-stands.jpg", alt: "Visite des stands d'exposition", width: 720, height: 405, credit: "Abidjan.net" },
    caption: "Visite des stands d'exposition",
    event: "3e édition du festival (2019)",
    sourceUrl: "https://news.abidjan.net/photos/633580-3eme-edition-du-festival-des-arts-et-de-la-culture-dan-denomme-tonkpi-nihidaley",
    tags: ["stands"],
  },
  {
    id: "2021-bienvenue",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-bienvenue.jpg", alt: "Banderole « Bienvenue au Tonkpi Nihidaley », du 7 au 12 décembre à Man", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Banderole « Bienvenue au Tonkpi Nihidaley », du 7 au 12 décembre à Man",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-musiciens",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-musiciens.jpg", alt: "Musiciens traditionnels sur la scène du festival", width: 900, height: 600, credit: "Abidjan.net" },
    caption: "Musiciens traditionnels sur la scène du festival",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-arts-vivants",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-arts-vivants.jpg", alt: "Affiche du festival : arts vivants, concours culturels, Sunga et mode, forum et colloque", width: 900, height: 1200, credit: "Abidjan.net" },
    caption: "Affiche du festival : arts vivants, concours culturels, Sunga et mode, forum et colloque",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-cafe-montagnes",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-cafe-montagnes.jpg", alt: "Sachets de café des montagnes présentés au forum économique", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Sachets de café des montagnes présentés au forum économique",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
    tags: ["stands"],
  },
  {
    id: "2021-degustation",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-degustation.jpg", alt: "Dégustation de café lors du forum économique", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Dégustation de café lors du forum économique",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
    tags: ["stands"],
  },
  {
    id: "2021-delegations",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-delegations.jpg", alt: "Délégations réunies devant le lieu du forum", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Délégations réunies devant le lieu du forum",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-forum",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-forum.jpg", alt: "Participants au forum économique", width: 900, height: 600, credit: "Abidjan.net" },
    caption: "Participants au forum économique",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-valorisation-cafe",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-valorisation-cafe.jpg", alt: "Présentation sur la valorisation du café du terroir montagneux", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Présentation sur la valorisation du café du terroir montagneux",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-banniere",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-banniere.jpg", alt: "Participants devant la bannière du festival", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Participants devant la bannière du festival",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2021-public",
    year: 2021,
    image: { src: "/images/gallery/2021/2021-public.jpg", alt: "Le public dans les allées du festival", width: 900, height: 675, credit: "Abidjan.net" },
    caption: "Le public dans les allées du festival",
    event: "4e édition du festival (2021)",
    sourceUrl: "https://news.abidjan.net/photos/747068-4eme-edition-du-festival-des-arts-et-de-la-culture-dan",
  },
  {
    id: "2022-concours-beaute",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-concours-beaute.jpg", alt: "Lauréates du concours de beauté et un créateur de mode", width: 1080, height: 720, credit: "Linfodrome" },
    caption: "Lauréates du concours de beauté et un créateur de mode",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://www.linfodrome.com/people/83124-nihidaley-5e-edition-la-beaute-de-la-femme-dan-et-le-meilleur-createur-de-mode-du-tonpki-mis-en-valeur",
  },
  {
    id: "2022-colloque",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-colloque.jpg", alt: "Le colloque « Culture et religion »", width: 1080, height: 720, credit: "Man-info" },
    caption: "Le colloque « Culture et religion »",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://man-info.net/2022/12/11/festival-nihidaley-colloque-culture-et-religion-au-centre-de-la-5eme-edition/",
  },
  {
    id: "2022-lancement",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-lancement.jpg", alt: "Conférence de presse de lancement de la 5e édition", width: 1024, height: 683, credit: "Lookatshows" },
    caption: "Conférence de presse de lancement de la 5e édition",
    event: "Lancement de la 5e édition (2022)",
    sourceUrl: "https://lookatshows.com/Blog_entry/festival-tonpki-nihidaley-la-5eme-edition-lancee",
  },
  {
    id: "2022-conference",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-conference.jpg", alt: "Tribune de la conférence de lancement", width: 1024, height: 683, credit: "Lookatshows" },
    caption: "Tribune de la conférence de lancement",
    event: "Lancement de la 5e édition (2022)",
    sourceUrl: "https://lookatshows.com/Blog_entry/festival-tonpki-nihidaley-la-5eme-edition-lancee",
  },
  {
    id: "2022-public",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-public.jpg", alt: "Le public de la conférence de lancement", width: 1024, height: 683, credit: "Lookatshows" },
    caption: "Le public de la conférence de lancement",
    event: "Lancement de la 5e édition (2022)",
    sourceUrl: "https://lookatshows.com/Blog_entry/festival-tonpki-nihidaley-la-5eme-edition-lancee",
  },
  {
    id: "2023-remise-dons",
    year: 2023,
    image: { src: "/images/gallery/2023/2023-remise-dons.jpg", alt: "Remise de présents lors de la 6e édition", width: 1500, height: 1070, credit: "Koaci" },
    caption: "Remise de présents lors de la 6e édition",
    event: "6e édition du festival (2023)",
    sourceUrl: "https://www.koaci.com/article/2023/12/21/cote-divoire/culture/cote-divoire-6e-edition-du-festival-tonkpi-nihidaley-le-conseil-cafe-cacao-au-coeur-de-la-promotion-de-lart-et-la-culture-dan_174592.html",
  },
  {
    id: "2023-cafe-cacao",
    year: 2023,
    image: { src: "/images/gallery/2023/2023-cafe-cacao.jpg", alt: "Lauréates sur le stand du Conseil du Café-Cacao", width: 1000, height: 939, credit: "Koaci" },
    caption: "Lauréates sur le stand du Conseil du Café-Cacao",
    event: "6e édition du festival (2023)",
    sourceUrl: "https://www.koaci.com/article/2023/12/21/cote-divoire/culture/cote-divoire-6e-edition-du-festival-tonkpi-nihidaley-le-conseil-cafe-cacao-au-coeur-de-la-promotion-de-lart-et-la-culture-dan_174592.html",
    tags: ["stands"],
  },
  {
    id: "2023-officiels",
    year: 2023,
    image: { src: "/images/gallery/2023/2023-officiels.jpg", alt: "Officiels et invités de la cérémonie d'ouverture", width: 1280, height: 604, credit: "Man-info" },
    caption: "Officiels et invités de la cérémonie d'ouverture",
    event: "Ouverture de la 6e édition (2023)",
    sourceUrl: "https://man-info.net/2023/12/14/man-tourisme-et-culture-la-6eme-edition-du-festival-tonkpi-nihidaley-ouverte-ce-mercredi-12-decembre/",
  },
  {
    id: "2024-allocution",
    year: 2024,
    image: { src: "/images/gallery/2024/2024-allocution.jpg", alt: "Allocution lors du lancement de la 7e édition", width: 1080, height: 967, credit: "Ivoir 24" },
    caption: "Allocution lors du lancement de la 7e édition",
    event: "Lancement de la 7e édition (2024)",
    sourceUrl: "https://ivoir24.net/2024/11/13/region-du-tonkpi-lancement-du-festival-tonpki-nihidaley-2024-une-celebration-de-la-culture-et-de-lintegration-a-man/",
  },
  {
    id: "2024-lancement",
    year: 2024,
    image: { src: "/images/gallery/2024/2024-lancement.jpg", alt: "Les invités réunis pour le lancement de la 7e édition", width: 1079, height: 720, credit: "Ivoir 24" },
    caption: "Les invités réunis pour le lancement de la 7e édition",
    event: "Lancement de la 7e édition (2024)",
    sourceUrl: "https://ivoir24.net/2024/11/13/region-du-tonkpi-lancement-du-festival-tonpki-nihidaley-2024-une-celebration-de-la-culture-et-de-lintegration-a-man/",
  },
  {
    id: "2024-dons",
    year: 2024,
    image: { src: "/images/gallery/2024/2024-dons.jpg", alt: "Remise de dons lors de la 7e édition", width: 700, height: 500, credit: "LePays225" },
    caption: "Remise de dons lors de la 7e édition",
    event: "7e édition du festival (2024)",
    sourceUrl: "https://lepays225.net/man-cote-divoire-festival-nihidaley-le-ministre-adjoumani-rassure/",
  },
  {
    id: "2025-lancement",
    year: 2025,
    image: { src: "/images/gallery/2025/2025-lancement.jpg", alt: "Délégation en tenues traditionnelles au lancement de la 8e édition", width: 720, height: 480, credit: "Connectionivoirienne" },
    caption: "Délégation en tenues traditionnelles au lancement de la 8e édition",
    event: "Lancement de la 8e édition (2025)",
    sourceUrl: "https://connectionivoirienne.net/2025/06/25/mabri-toikeusse-annonce-le-coup-denvoi-du-festival-tonkpi-nihidaley-2025/",
  },
  {
    id: "2025-allocution",
    year: 2025,
    image: { src: "/images/gallery/2025/2025-allocution.jpg", alt: "Allocution au lancement de la 8e édition", width: 1152, height: 864, credit: "Ivoire Inter" },
    caption: "Allocution au lancement de la 8e édition",
    event: "Lancement de la 8e édition (2025)",
    sourceUrl: "https://ivoireinter.com/news.php?actualite=Cote-d-Ivoire-la-8e-edition-du-festival-Tonkpi-Nihidaley-lancee-a-Abidjan",
  },
  {
    id: "2026-passage-masque",
    year: 2026,
    image: { src: "/images/gallery/2026/2026-passage-masque.jpg", alt: "Passage d'un masque Dan accompagné de danseurs", width: 515, height: 336, credit: "AIP" },
    caption: "Passage d'un masque Dan accompagné de danseurs",
    event: "Lancement de la 9e édition à Zouan-Hounien (2026)",
    sourceUrl: "https://www.aip.ci/cote-divoire-aip-tonkpi-nihidaley-2026-la-culture-dan-mobilisee-pour-preserver-son-identite-a-lere-du-numerique/",
  },
  {
    id: "2026-masques-danse",
    year: 2026,
    image: { src: "/images/gallery/2026/2026-masques-danse.jpg", alt: "Masques et danseurs en pagne Dan rayé", width: 800, height: 462, credit: "Fraternité Matin" },
    caption: "Masques et danseurs en pagne Dan rayé",
    event: "Illustration de l'annonce de la 9e édition (2026)",
    sourceUrl: "https://www.fratmat.info/article/2643499/culture/tonkpi-nihidaley-2026-la-9e-edition-placee-sous-le-signe-de-la-culture-et-de-la-communication",
  },
  {
    id: "2026-danse-lancement",
    year: 2026,
    image: { src: "/images/gallery/2026/2026-danse-lancement.jpg", alt: "Danse des femmes au lancement de la 9e édition", width: 960, height: 640, credit: "AIP" },
    caption: "Danse des femmes au lancement de la 9e édition",
    event: "Lancement de la 9e édition à Zouan-Hounien (2026)",
    sourceUrl: "https://www.aip.ci/cote-divoire-aip-tonkpi-nihidaley-2026-la-culture-dan-mobilisee-pour-preserver-son-identite-a-lere-du-numerique/",
  },
  {
    id: "2026-mabri",
    year: 2026,
    image: { src: "/images/gallery/2026/2026-mabri.jpg", alt: "Le ministre Abdallah Albert Toikeusse Mabri au lancement des préparatifs de l'édition 2026", width: 1293, height: 768, credit: "Fraternité Matin" },
    caption: "Le ministre Abdallah Albert Toikeusse Mabri au lancement des préparatifs de l'édition 2026",
    event: "Lancement de l'édition 2026",
    sourceUrl: "https://www.fratmat.info/article/2643499/culture/tonkpi-nihidaley-2026-la-9e-edition-placee-sous-le-signe-de-la-culture-et-de-la-communication",
  },
  {
    id: "2026-colloque",
    year: 2026,
    image: { src: "/images/gallery/2026/2026-colloque.jpg", alt: "Ouverture du colloque sur la culture et la communication", width: 960, height: 640, credit: "AIP" },
    caption: "Ouverture du colloque sur la culture et la communication",
    event: "Ouverture de la 9e édition (2026)",
    sourceUrl: "https://www.aip.ci/cote-divoire-aip-le-festival-tonkpi-nihidaley-ouvre-sa-9e-edition-par-un-colloque-sur-la-culture-et-la-communication-a-man/",
  },
  // Stands, produits du terroir et savoir-faire (page Expositions), hors albums si l'édition en a déjà 10.
  {
    id: "2017-ignames",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-ignames.jpg", alt: "Corbeille d'ignames portée lors de la présentation des produits du terroir", width: 720, height: 598, credit: "Abidjan.net" },
    caption: "Corbeille d'ignames portée lors de la présentation des produits du terroir",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
    tags: ["stands"],
  },
  {
    id: "2017-bananes",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-bananes.jpg", alt: "Régime de bananes porté lors de la présentation des produits du terroir", width: 720, height: 537, credit: "Abidjan.net" },
    caption: "Régime de bananes porté lors de la présentation des produits du terroir",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
    tags: ["stands"],
  },
  {
    id: "2017-corbeille-terroir",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-corbeille-terroir.jpg", alt: "Corbeille d'arachides présentée parmi les produits du terroir", width: 720, height: 665, credit: "Abidjan.net" },
    caption: "Corbeille d'arachides présentée parmi les produits du terroir",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
    tags: ["stands"],
  },
  {
    id: "2017-natte-tressee",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-natte-tressee.jpg", alt: "Natte tressée déroulée devant les invités de la cérémonie", width: 720, height: 480, credit: "Abidjan.net" },
    caption: "Natte tressée déroulée devant les invités de la cérémonie",
    event: "Cérémonie de lancement du festival (2017)",
    sourceUrl: "https://news.abidjan.net/photos/452217-ceremonie-de-lancement-du-festival-du-tonpki-nihidaley-2017",
    tags: ["stands"],
  },
  {
    id: "2017-chapiteaux",
    year: 2017,
    image: { src: "/images/gallery/2017/2017-chapiteaux.jpg", alt: "Danse sous les chapiteaux du festival", width: 720, height: 437, credit: "Abidjan.net" },
    caption: "Danse sous les chapiteaux du festival",
    event: "Cérémonie d'ouverture à Man (2017)",
    sourceUrl: "https://news.abidjan.net/photos/479370-ceremonie-douverture-du-nihidayikpi-a-man",
  },
  {
    id: "2022-plats-dan",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-plats-dan.jpg", alt: "Plats traditionnels Dan servis dans des canaris au concours culinaire", width: 720, height: 480, credit: "Linfodrome" },
    caption: "Plats traditionnels Dan servis dans des canaris au concours culinaire",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://www.linfodrome.com/people/83004-patrimoine-gastronomique-le-peuple-dan-valorise-sa-culture-a-travers-un-concours-culinaire",
    tags: ["stands"],
  },
  {
    id: "2022-femmes-gerbes",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-femmes-gerbes.jpg", alt: "Femmes en pagne Dan et invités, gerbes de paille à la main", width: 1080, height: 720, credit: "Man-info" },
    caption: "Femmes en pagne Dan et invités, gerbes de paille à la main",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://man-info.net/2022/12/11/festival-nihidaley-colloque-culture-et-religion-au-centre-de-la-5eme-edition/",
  },
  {
    id: "2022-tribune-colloque",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-tribune-colloque.jpg", alt: "La tribune du colloque « Culture et religion »", width: 1080, height: 720, credit: "Man-info" },
    caption: "La tribune du colloque « Culture et religion »",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://man-info.net/2022/12/11/festival-nihidaley-colloque-culture-et-religion-au-centre-de-la-5eme-edition/",
  },
  {
    id: "2022-accueil-colloque",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-accueil-colloque.jpg", alt: "Accueil des participants au colloque", width: 1080, height: 720, credit: "Man-info" },
    caption: "Accueil des participants au colloque",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://man-info.net/2022/12/11/festival-nihidaley-colloque-culture-et-religion-au-centre-de-la-5eme-edition/",
  },
  {
    id: "2022-salle-colloque",
    year: 2022,
    image: { src: "/images/gallery/2022/2022-salle-colloque.jpg", alt: "Les participants du colloque « Culture et religion »", width: 1080, height: 720, credit: "Man-info" },
    caption: "Les participants du colloque « Culture et religion »",
    event: "5e édition du festival (2022)",
    sourceUrl: "https://man-info.net/2022/12/11/festival-nihidaley-colloque-culture-et-religion-au-centre-de-la-5eme-edition/",
  },
  {
    id: "2023-masque-colloque",
    year: 2023,
    image: { src: "/images/gallery/2023/2023-masque-colloque.jpg", alt: "Sortie d'un masque Dan pendant le colloque de la 6e édition", width: 1040, height: 780, credit: "Man-info" },
    caption: "Sortie d'un masque Dan pendant le colloque de la 6e édition",
    event: "6e édition du festival (2023)",
    sourceUrl: "https://man-info.net/2023/12/14/man-tourisme-et-culture-la-6eme-edition-du-festival-tonkpi-nihidaley-ouverte-ce-mercredi-12-decembre/",
  },
  {
    id: "2023-conference-inaugurale",
    year: 2023,
    image: { src: "/images/gallery/2023/2023-conference-inaugurale.jpg", alt: "Le ministre-gouverneur Albert Flindé à la conférence inaugurale", width: 1040, height: 780, credit: "Man-info" },
    caption: "Le ministre-gouverneur Albert Flindé à la conférence inaugurale",
    event: "6e édition du festival (2023)",
    sourceUrl: "https://man-info.net/2023/12/14/man-tourisme-et-culture-la-6eme-edition-du-festival-tonkpi-nihidaley-ouverte-ce-mercredi-12-decembre/",
  },
  {
    id: "2023-tribune",
    year: 2023,
    image: { src: "/images/gallery/2023/2023-tribune.jpg", alt: "La tribune de la conférence inaugurale au Centre Béthanie", width: 1040, height: 780, credit: "Man-info" },
    caption: "La tribune de la conférence inaugurale au Centre Béthanie",
    event: "6e édition du festival (2023)",
    sourceUrl: "https://man-info.net/2023/12/14/man-tourisme-et-culture-la-6eme-edition-du-festival-tonkpi-nihidaley-ouverte-ce-mercredi-12-decembre/",
  },
  {
    id: "2024-masque-echassier",
    year: 2024,
    image: { src: "/images/gallery/2024/2024-masque-echassier.jpg", alt: "Masque échassier devant la scène du festival", width: 721, height: 1600, credit: "Man-info", focalPoint: "50% 30%" },
    caption: "Masque échassier devant la scène du festival",
    event: "7e édition du festival (2024)",
    sourceUrl: "https://man-info.net/2024/12/19/lancement-de-la-7e-edition-du-festival-tonkpi-nihidaley-le-ministre-mamadou-toure-fait-dimportantes-annonces-aux-jeunes/",
  },
];

const byId = new Map(photos.map((entry) => [entry.id, entry]));

/** Image d'une photo par identifiant ; erreur à la compilation des données si l'identifiant est inconnu. */
export function photo(id: string, focalPoint?: string): ImageAsset {
  const entry = byId.get(id);
  if (!entry) throw new Error(`Photo inconnue : ${id}`);
  return focalPoint ? { ...entry.image, focalPoint } : entry.image;
}

/**
 * Même photo, servie depuis sa copie rangée dans un dossier de rubrique
 * (ex. « culture/masques/... »). Les copies sont créées par `node scripts/organize-images.mjs`.
 */
export function photoAt(id: string, path: string, focalPoint?: string): ImageAsset {
  return { ...photo(id, focalPoint), src: `/images/${path}` };
}

/** Photos portant une étiquette (ex. « benevoles »), toutes éditions confondues. */
export function photosTagged(tag: string): EditionPhoto[] {
  return photos.filter((entry) => entry.tags?.includes(tag));
}

/** Photos d'une édition, dans l'ordre de sélection. */
export function photosOf(year: number): EditionPhoto[] {
  return photos.filter((entry) => entry.year === year);
}

/** Page du site pouvant recevoir une photo d'en-tête. */
export type PageVisualKey =
  | "editions"
  | "programme"
  | "business-forum"
  | "expositions"
  | "participer"
  | "presse"
  | "galerie"
  | "culture-dan"
  | "le-festival"
  | "contact";

/** Photo d'arrière-plan de l'en-tête de chaque page (assombrie par PageHeader). */
export const pageVisuals: Record<PageVisualKey, string> = {
  // identifiant de la photo ; le fichier servi est banners/pages/<page>.jpg
  // Photos d'au moins 1 000 px de large : une photo plus petite paraît floue en plein écran.
  editions: "2017-danseurs-percussions",
  programme: "2019-defile-masques",
  "business-forum": "2023-officiels",
  expositions: "2023-cafe-cacao",
  participer: "2018-benevole-0632",
  presse: "2026-mabri",
  galerie: "2017-danse-femmes",
  "culture-dan": "2017-danse-femmes", // remplacée par la Dent de Man (voir visuals.service)
  "le-festival": "2018-benevole-0555",
  contact: "2023-remise-dons",
};
