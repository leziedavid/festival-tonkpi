import type {
  ChronicleMoment,
  ChronicleSection,
  ChronicleSectionKey,
  EditionChronicle,
} from "@/types";

/**
 * Récit de chaque édition (14 rubriques, la galerie étant rendue à part).
 *
 * Règle éditoriale :
 * - `sourced` : chaque fait (nom, date, chiffre, citation) vient d'un article listé dans `articleIds`
 *   ou des archives du comité ;
 * - `editorial` : texte de présentation rédigé pour le site. Il décrit l'esprit du festival
 *   sans inventer de nom, de chiffre, de date ni de citation. Il est signalé comme tel à l'écran.
 */

const sourced = (
  key: ChronicleSectionKey,
  paragraphs: string[],
  articleIds: string[] = [],
  extra: Partial<ChronicleSection> = {},
): ChronicleSection => ({
  key,
  paragraphs,
  articleIds,
  basis: "sourced",
  ...extra,
});

const editorial = (
  key: ChronicleSectionKey,
  paragraphs: string[],
  extra: Partial<ChronicleSection> = {},
): ChronicleSection => ({
  key,
  paragraphs,
  basis: "editorial",
  ...extra,
});

const m = (
  label: string,
  text: string,
  basis: ChronicleMoment["basis"] = "sourced",
): ChronicleMoment => ({ label, text, basis });

/** Les trois objectifs opératoires du festival, rappelés par son commissaire général (Koaci, 2023). */
const FESTIVAL_OBJECTIVES = [
  "Faire de la culture Dan un fondement du développement intégral de la région.",
  "Faire de la culture un facteur de rassemblement des fils et des filles de la région, pour relever le défi de la cohésion sociale et de la paix.",
  "Faire du festival un moment de brassage des cultures, pour relever le défi de la mondialisation.",
];

/* Textes de présentation réutilisables : l'esprit de chaque espace, sans fait daté. */
const VILLAGE_EDITORIAL = [
  "Au cœur du site, le village artisanal rassemble les mains qui font vivre la culture Dan : sculpteurs de masques et de statuettes, tisserands du pagne traditionnel, vanniers, potiers et forgerons. Les visiteurs y découvrent les gestes, les matières et les savoir-faire transmis de génération en génération.",
  "On y vient pour acheter une pièce, mais surtout pour échanger avec les artisans, comprendre la signification d'un motif ou l'usage d'un objet, et repartir avec un fragment du patrimoine du Tonkpi.",
];
const ANIMATIONS_EDITORIAL = [
  "Entre deux temps de réflexion, le festival s'anime : jeux et sports patrimoniaux, activités pour les enfants et les familles, concours et rencontres entre les communautés. Le site devient un lieu de fête ouvert à tous.",
];
const SPECTACLES_EDITORIAL = [
  "Les soirées appartiennent aux arts vivants : danses traditionnelles, sorties de masques, percussions, chants et musiques d'inspiration Dan. Chaque prestation rappelle que le patrimoine du Tonkpi est d'abord une culture vivante, partagée sur scène et dans la rue.",
];

export const editionChronicles: EditionChronicle[] = [
  /* ───────────────────────── 2017 · 1re édition ───────────────────────── */
  {
    editionYear: 2017,
    sections: [
      sourced(
        "presentation",
        [
          "Tout commence en 2017. Le festival des arts et de la culture Dan est présenté au public lors d'une cérémonie de lancement à Abidjan, en juillet, avant de prendre vie à Man en décembre.",
          "À l'initiative d'Albert Toikeusse Mabri, président du conseil régional du Tonkpi, cette première édition pose les fondations d'un rendez-vous annuel : faire de la culture Dan le principal levier du développement économique, touristique et social de la région.",
        ],
        ["press-2017-abidjan-net", "press-2017-abidjan-net-man"],
      ),
      sourced("theme", [
        "« Culture et développement : enjeux et perspectives pour la région du Tonkpi ». Le thème fondateur affirme d'emblée l'ambition du festival : la culture n'est pas seulement un héritage à préserver, c'est une ressource pour l'avenir du territoire.",
      ]),
      sourced(
        "objectifs",
        [
          "La première édition s'est fixé sept objectifs, qui structurent encore aujourd'hui le festival.",
        ],
        [],
        {
          items: [
            "Valoriser la culture et l'identité Dan.",
            "Préserver le patrimoine culturel et naturel.",
            "Faire de la culture un moteur du développement régional.",
            "Promouvoir le tourisme.",
            "Attirer les investisseurs.",
            "Renforcer la cohésion sociale.",
            "Positionner le Tonkpi comme une destination culturelle majeure en Côte d'Ivoire.",
          ],
        },
      ),
      sourced(
        "activites",
        [
          "Dès sa première édition, le festival réunit la réflexion, l'économie, les arts et la fête.",
        ],
        [],
        {
          items: [
            "Forum économique « Investir dans le Tonkpi »",
            "Colloque scientifique",
            "Village du festival, marché artisanal et village gastronomique",
            "Expositions de photographie, de sculpture et de peinture",
            "Parade carnavalesque",
            "Masques Dan, danses traditionnelles, contes, slam et concerts",
            "Sports patrimoniaux, randonnées et visites touristiques",
            "Marche de la paix, activités pour les enfants et fitness",
          ],
        },
      ),
      sourced(
        "deroulement",
        [
          "La première édition se vit en deux temps : le lancement à Abidjan, qui fait connaître le projet, puis la semaine de festival à Man, conclue par la grande cérémonie du Nihidayikpi.",
        ],
        ["press-2017-abidjan-net", "press-2017-abidjan-net-man"],
        {
          moments: [
            m(
              "Juillet · Lancement à Abidjan",
              "Le festival est présenté au public et aux partenaires lors d'une cérémonie de lancement à Abidjan.",
            ),
            m(
              "Ouverture à Man",
              "Le village du festival ouvre ses portes : stands, expositions, marché artisanal et village gastronomique accueillent les premiers visiteurs.",
              "editorial",
            ),
            m(
              "Au fil de la semaine",
              "Le forum économique et le colloque alternent avec les sorties de masques, la parade, les danses et les activités sportives et touristiques.",
              "editorial",
            ),
            m(
              "Décembre · Le Nihidayikpi",
              "Masques, danses et tenues en pagne Dan tissé composent la cérémonie du Nihidayikpi, temps fort de la clôture à Man.",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "L'initiateur du festival, Albert Toikeusse Mabri, président du conseil régional du Tonkpi, porte cette première édition. Autour de lui, autorités administratives et coutumières, cadres de la région, artistes et populations se retrouvent à Man.",
        ],
        ["press-2017-abidjan-net"],
      ),
      sourced("expositions", [
        "Trois expositions donnent à voir la création du Tonkpi : la photographie, qui saisit les paysages et les visages de la région ; la sculpture, héritière de l'art des masques ; et la peinture, qui réinterprète les motifs et les couleurs Dan.",
      ]),
      sourced("village-artisanal", [
        "Le marché artisanal et le village gastronomique s'installent au sein du village du festival.",
        ...VILLAGE_EDITORIAL.slice(0, 1),
      ]),
      sourced("forum", [
        "Le forum « Investir dans le Tonkpi » réunit acteurs publics et privés autour des opportunités de la région : tourisme, agriculture, industries culturelles et infrastructures. Il inscrit d'emblée le festival dans une logique de développement.",
      ]),
      sourced("colloque", [
        "Le colloque scientifique ouvre la réflexion sur le thème de l'édition : comment la culture peut-elle porter le développement du Tonkpi ? Chercheurs, universitaires et gardiens des traditions y croisent leurs regards.",
      ]),
      sourced("animations", [
        "Parade carnavalesque, marche de la paix, sports patrimoniaux, randonnées, visites touristiques, fitness et activités pour les enfants : le festival investit toute la ville.",
      ]),
      sourced("spectacles", [
        "Masques Dan, danses traditionnelles, contes, slam et concerts rythment la semaine et donnent au festival sa couleur populaire.",
      ]),
      editorial("bilan", [
        "La première édition installe le festival dans le paysage culturel ivoirien et fixe sa méthode : réfléchir, entreprendre et célébrer ensemble. Les éditions suivantes reprendront cette architecture, enrichie année après année.",
      ]),
    ],
  },

  /* ───────────────────────── 2018 · 2e édition ───────────────────────── */
  {
    editionYear: 2018,
    sections: [
      sourced(
        "presentation",
        [
          "Le 1er décembre 2018, Man ouvre la deuxième édition du festival des arts et de la culture Nihidaley, toujours à l'initiative d'Albert Mabri Toikeusse, alors ministre de l'Enseignement supérieur et président du conseil régional du Tonkpi.",
          "Le festival confirme son ancrage : sous un grand chapiteau climatisé, une cinquantaine d'exposants présentent les richesses artistiques, agricoles, touristiques et économiques de la région.",
        ],
        ["press-2018-abidjan-net"],
      ),
      sourced("theme", [
        "« Culture et cohésion sociale ». La deuxième édition fait de la culture un facteur de paix, d'unité et de développement durable pour toutes les communautés du Tonkpi.",
      ]),
      sourced("objectifs", ["Cinq objectifs guident cette édition."], [], {
        items: [
          "Renforcer la cohésion sociale.",
          "Valoriser les traditions Dan.",
          "Favoriser le dialogue interculturel.",
          "Développer l'économie locale.",
          "Promouvoir les richesses touristiques du Tonkpi.",
        ],
      }),
      sourced(
        "activites",
        [
          "Expositions, jeux traditionnels et arts vivants composent le programme.",
        ],
        ["press-2018-abidjan-net"],
        {
          items: [
            "Exposition d'une cinquantaine d'exposants sous chapiteau",
            "Jeux matrimoniaux et lutte traditionnelle",
            "Stand de promotion du café et du cacao du terroir",
            "Danses, masques et animations culturelles",
          ],
        },
      ),
      sourced(
        "deroulement",
        [
          "La deuxième édition s'ouvre le 1er décembre et se prolonge pendant plusieurs jours de rencontres et de festivités.",
        ],
        ["press-2018-abidjan-net"],
        {
          moments: [
            m(
              "1er décembre · Ouverture",
              "Le festival s'ouvre à Man ; le chapiteau des exposants accueille ses premiers visiteurs.",
            ),
            m(
              "Les jours d'exposition",
              "Les visiteurs parcourent les stands : produits agricoles, artisanat, potentiel touristique. Au stand du Conseil du café-cacao, on déguste et l'on découvre les vertus du café et du cacao du terroir.",
            ),
            m(
              "Jeux matrimoniaux et lutte",
              "Le public découvre la lutte traditionnelle, présentée comme l'héritage des jeux de force par lesquels les anciens préparaient les jeunes à protéger leur communauté.",
            ),
            m(
              "Clôture",
              "La semaine s'achève dans la fête, autour des masques et des danses qui font l'identité du festival.",
              "editorial",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "Le festival est porté par Albert Mabri Toikeusse, président du conseil régional du Tonkpi. Le Conseil du café-cacao y tient un stand, représenté par Touré Abibata ; la commission des jeux matrimoniaux est représentée par Bleu Charlemagne.",
        ],
        ["press-2018-abidjan-net"],
      ),
      sourced(
        "expositions",
        [
          "Une cinquantaine d'exposants de différents secteurs d'activité sont réunis sous un chapiteau climatisé pour faire découvrir les potentialités artistiques, agricoles, touristiques et économiques du Tonkpi.",
          "Le Conseil du café-cacao y fait la promotion du café et du cacao du terroir, en rappelant leurs qualités nutritionnelles.",
        ],
        ["press-2018-abidjan-net"],
      ),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      editorial("forum", [
        "Fidèle à son ambition économique, le festival réserve un temps aux échanges entre porteurs de projets, institutions et partenaires autour des filières de la région. Le détail de cette session reste à documenter.",
      ]),
      editorial("colloque", [
        "Comme à chaque édition, la réflexion accompagne la fête : le thème de la cohésion sociale invite universitaires et autorités coutumières à interroger le rôle de la culture dans le vivre-ensemble. Le programme détaillé reste à documenter.",
      ]),
      sourced(
        "animations",
        [
          "Les jeux matrimoniaux et la lutte traditionnelle attirent les foules. « La lutte traditionnelle est un jeu d'habileté et est physique », explique le représentant de la commission : un héritage des jeux de force des anciens.",
        ],
        ["press-2018-abidjan-net"],
      ),
      editorial("spectacles", SPECTACLES_EDITORIAL),
      sourced(
        "bilan",
        [
          "Selon les organisateurs, la deuxième édition a accueilli plus de 150 000 visiteurs. Le chef du village Nihidaley souligne qu'aucun incident n'a été enregistré au cours des deux premières éditions.",
        ],
        ["press-2019-fratmat"],
      ),
    ],
  },

  /* ───────────────────────── 2019 · 3e édition ───────────────────────── */
  {
    editionYear: 2019,
    sections: [
      sourced(
        "presentation",
        [
          "Du 8 au 14 décembre 2019, Man accueille la troisième édition du Tonkpi Nihidaley. Le festival s'inscrit dans un double contexte : la sauvegarde du patrimoine Dan et le développement durable de la région du Tonkpi.",
          "Dans une période marquée par les échéances électorales, cette édition met la culture au service de la paix. Le village Nihidaley ouvre le 8 décembre en présence de quatre membres du gouvernement.",
        ],
        ["press-2019-fratmat", "press-2019-abidjan-net-bilan"],
      ),
      sourced(
        "theme",
        [
          "« Paix et culture » (« La culture et la paix » dans le discours d'ouverture). Pour le chef du village Nihidaley, il s'agit de montrer pendant une semaine combien les Dan sont épris de paix.",
        ],
        ["press-2019-fratmat"],
      ),
      sourced(
        "objectifs",
        [
          "L'objectif général reste de contribuer à la valorisation et au rayonnement de la culture et de l'identité Dan. Cette édition y ajoute :",
        ],
        ["press-2019-abidjan-net-bilan"],
        {
          items: [
            "Consolider la paix.",
            "Favoriser le dialogue entre les communautés.",
            "Préserver les valeurs traditionnelles.",
            "Renforcer le rôle des autorités coutumières.",
            "Promouvoir le patrimoine Dan comme facteur d'unité nationale.",
          ],
        },
      ),
      sourced(
        "activites",
        [
          "Sept jours de festival, annoncés dès l'ouverture par le président du conseil régional.",
        ],
        ["press-2019-fratmat", "press-2019-abidjan-net-bilan"],
        {
          items: [
            "Village gastronomique et concours culinaire",
            "50 stands d'exposition et marché du festival",
            "Forum économique et colloque",
            "Concours de beauté Sunga et défilé de mode",
            "Arts vivants : danses, contes et musiques d'inspiration traditionnelle",
            "Sports patrimoniaux et visites des attraits touristiques",
            "Cérémonie du Nihidaley Kpi",
          ],
        },
      ),
      sourced(
        "deroulement",
        [
          "Une semaine complète, de l'ouverture du village au grand rassemblement du Nihidayi-kpi.",
        ],
        ["press-2019-fratmat", "press-2019-abidjan-net-bilan"],
        {
          moments: [
            m(
              "Dimanche 8 décembre · Ouverture",
              "Ouverture officielle du village Nihidaley en présence de quatre membres du gouvernement. Le village gastronomique et son concours culinaire sont déjà ouverts ; 50 stands attendent les visiteurs sous le chapiteau.",
            ),
            m(
              "En semaine · Réflexion",
              "Le forum économique et le colloque réunissent chercheurs, institutions et acteurs économiques autour de la culture et du développement du Tonkpi.",
            ),
            m(
              "En semaine · Concours et arts vivants",
              "Concours Sunga, défilé de mode, danses, contes, musiques, sports patrimoniaux et visites touristiques animent la ville.",
            ),
            m(
              "Samedi 14 décembre · Nihidayi-kpi",
              "Grand moment de clôture : Albert Toikeusse Mabri y prononce son discours et salue le peuple invité de l'édition.",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "Le peuple Attié (Akyé) est l'invité spécial national, le Maroc l'invité international. Le préfet Mamadou Kamara, secrétaire général de la Chambre nationale des rois et chefs traditionnels, est le chef du village Nihidaley.",
          "Le colloque est porté par le professeur Gilbert Gonnin, président du comité scientifique, et le professeur Mathieu Lou Bamba, commissaire général du festival.",
        ],
        ["press-2019-fratmat", "press-2019-abidjan-net-bilan"],
        {
          items: [
            "Albert Toikeusse Mabri, président du conseil régional du Tonkpi",
            "Peuple Attié (invité national)",
            "Royaume du Maroc (invité international)",
            "Préfet Mamadou Kamara",
            "Pr Gilbert Gonnin",
            "Pr Mathieu Lou Bamba",
          ],
        },
      ),
      sourced(
        "expositions",
        [
          "Cinquante stands sont installés dans un chapiteau climatisé pour les expositions et le marché du festival.",
        ],
        ["press-2019-fratmat"],
      ),
      sourced(
        "village-artisanal",
        [
          "Le village Nihidaley est pensé pour accueillir les foules dans de meilleures conditions que l'édition précédente : commodités, stands, village gastronomique. Le chef du village appelle les festivaliers à la discipline et à la propreté.",
          ...VILLAGE_EDITORIAL.slice(1),
        ],
        ["press-2019-fratmat"],
      ),
      sourced(
        "forum",
        [
          "Le forum économique est, avec le colloque, l'une des deux activités de réflexion de l'édition, consacrées à la culture et au développement du Tonkpi.",
        ],
        ["press-2019-abidjan-net-bilan"],
      ),
      sourced(
        "colloque",
        [
          "Les participants au colloque bénéficient de réflexions sur les fondamentaux de la culture Dan, sous la conduite du président du comité scientifique et du commissaire général du festival.",
        ],
        ["press-2019-abidjan-net-bilan"],
      ),
      sourced(
        "animations",
        [
          "Concours culturels, concours culinaire, concours de beauté Sunga, défilé de mode, sports patrimoniaux et visites des attraits touristiques rythment la semaine.",
        ],
        ["press-2019-fratmat", "press-2019-abidjan-net-bilan"],
      ),
      sourced(
        "spectacles",
        [
          "Les arts vivants sont à l'honneur : danses, contes et musiques d'inspiration traditionnelle, jusqu'à la cérémonie du Nihidaley Kpi.",
        ],
        ["press-2019-fratmat"],
      ),
      sourced(
        "bilan",
        [
          "Le bilan publié fait état de 300 000 festivaliers. Dans son discours de clôture, Albert Toikeusse Mabri veut faire du festival « un projet culturel fédérateur, structurant et porteur de dynamismes innovants, afin que la culture soit le soubassement de notre action de développement ».",
          "Il rappelle aussi que le festival accueille chaque année un peuple invité, pour renforcer la cohésion entre les filles et fils de Côte d'Ivoire.",
        ],
        ["press-2019-abidjan-net-bilan"],
      ),
    ],
  },

  /* ───────────────────────── 2021 · 4e édition ───────────────────────── */
  {
    editionYear: 2021,
    sections: [
      sourced(
        "presentation",
        [
          "Après une année sans festival, le Tonkpi Nihidaley revient. Sa quatrième édition est lancée le 24 novembre 2021 au siège de l'UNESCO à Abidjan-Cocody, puis se tient du 8 au 12 décembre à Man.",
          "Son objectif général : contribuer à la valorisation et au rayonnement de la culture et de l'identité Dan. « Le train de Tonkpi Nihidaley ne laisse personne en bordure de chemin », résume le commissaire général.",
        ],
        ["press-2021-abidjan-net-lancement", "press-2021-abidjan-net"],
      ),
      sourced(
        "theme",
        [
          "« Culture et hospitalité ». Après la culture et le développement puis la culture et la paix, le colloque se penche sur l'hospitalité, valeur cardinale des peuples du Tonkpi.",
        ],
        ["press-2021-abidjan-net-lancement", "press-2021-abidjan-net"],
      ),
      sourced(
        "objectifs",
        ["Le festival poursuit ses objectifs permanents :"],
        ["press-2023-koaci"],
        { items: FESTIVAL_OBJECTIVES },
      ),
      sourced(
        "activites",
        [
          "Le commissaire général présente les grandes articulations de l'édition lors du lancement.",
        ],
        ["press-2021-abidjan-net-lancement", "press-2021-sentinelles"],
        {
          items: [
            "Arts vivants : danses et masques",
            "Exposition de produits artistiques, artisanaux et agricoles de la région et de la sous-région",
            "Concours de gastronomie locale, de mode en pagne traditionnel et de beauté Sunga",
            "Moments des invités spéciaux et des alliés",
            "Moments des femmes, des jeunes et des tout-petits",
            "Forum économique et colloque",
            "Village gastronomique et concert",
          ],
        },
      ),
      sourced(
        "deroulement",
        ["Du lancement à Abidjan aux cinq jours de festival à Man."],
        [
          "press-2021-abidjan-net-lancement",
          "press-2021-abidjan-net",
          "press-2021-sentinelles",
        ],
        {
          moments: [
            m(
              "24 novembre · Lancement à l'UNESCO",
              "Conférence de presse au siège de l'UNESCO à Abidjan, en présence de la représentante de l'UNESCO en Côte d'Ivoire, qui salue l'initiative.",
            ),
            m(
              "8 décembre · Ouverture à Man",
              "Le festival s'ouvre à Man. L'édition se déroule en présence du ministre-gouverneur du district des Montagnes et du président du conseil régional du Tonkpi.",
            ),
            m(
              "Pendant le festival",
              "Colloque, panels, forum économique sur le café des montagnes, stands d'exposition et séances de dégustation de café et de chocolat.",
            ),
            m(
              "Les concours",
              "Concours de gastronomie, de mode en pagne traditionnel et de beauté Sunga, devant un large public.",
            ),
            m(
              "12 décembre · Clôture",
              "Les festivités se referment à Man ; le concert du groupe Yodé et Siro avait été annoncé comme le clou de l'édition.",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "Le peuple Agni est l'invité spécial national, l'Afrique du Sud le pays invité. L'ouverture se tient en présence de personnalités de l'État et de la région.",
        ],
        [
          "press-2021-abidjan-net-lancement",
          "press-2021-abidjan-net",
          "press-2021-sentinelles",
        ],
        {
          items: [
            "Albert Flindé, ministre-gouverneur du district des Montagnes",
            "Albert Toikeusse Mabri, président du conseil régional du Tonkpi",
            "Jean Cyrille Attri, préfet de la région du Tonkpi, représentant le ministre de l'Intérieur",
            "Anne Lemaistre, représentante de l'UNESCO en Côte d'Ivoire (lancement)",
            "Pr Mathieu Lou Bamba, commissaire général",
            "Peuple Agni (invité national) et Afrique du Sud (pays invité)",
          ],
        },
      ),
      sourced(
        "expositions",
        [
          "L'exposition présente des gammes variées de produits artistiques, artisanaux et agricoles de la région et de la sous-région. Le Conseil du café-cacao y anime un stand de communication et de dégustation des cafés et chocolats de Côte d'Ivoire.",
        ],
        ["press-2021-abidjan-net-lancement", "press-2021-abidjan-net"],
      ),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      sourced(
        "forum",
        [
          "Le forum économique porte sur les potentialités économiques de la région, avec un accent sur la valorisation du café des montagnes, produit emblématique du Tonkpi. Des producteurs de Man sont formés à sa transformation.",
        ],
        ["press-2021-abidjan-net-lancement", "press-2021-abidjan-net"],
      ),
      sourced(
        "colloque",
        [
          "Le colloque explore le thème « Culture et hospitalité ». Les organisateurs saluent l'engouement des panélistes lors des travaux.",
        ],
        ["press-2021-abidjan-net-lancement", "press-2021-abidjan-net"],
      ),
      sourced(
        "animations",
        [
          "Concours de gastronomie, de mode et de beauté Sunga, moments réservés aux femmes, aux jeunes et aux tout-petits : chacun trouve sa place dans le festival.",
        ],
        ["press-2021-abidjan-net-lancement"],
      ),
      sourced(
        "spectacles",
        [
          "Danses traditionnelles et masques animent l'édition. Le concert du groupe zouglou Yodé et Siro est annoncé comme le clou du festival.",
        ],
        ["press-2021-sentinelles"],
      ),
      sourced(
        "bilan",
        [
          "La quatrième édition est jugée réussie au regard de la mobilisation des acteurs, de l'engouement des panélistes et de l'intérêt suscité auprès de la population du Tonkpi et des partenaires.",
        ],
        ["press-2021-abidjan-net"],
      ),
    ],
  },

  /* ───────────────────────── 2022 · 5e édition ───────────────────────── */
  {
    editionYear: 2022,
    sections: [
      sourced(
        "presentation",
        [
          "La cinquième édition démarre le mercredi 7 décembre 2022 à l'espace Nihidaley, dans le quartier Grand Gbapleu à Man. Elle est placée sous le sceau de la maturité et de la réconciliation.",
          "L'objectif affiché par les organisateurs reste de contribuer à la valorisation et au rayonnement de la culture et de l'identité Dan.",
        ],
        ["press-2022-man-info"],
      ),
      sourced(
        "theme",
        [
          "Le thème officiel de l'édition reste à documenter. Son colloque est consacré au thème « Culture et religion ».",
        ],
        ["press-2022-man-info"],
      ),
      sourced(
        "objectifs",
        ["Le festival poursuit ses objectifs permanents :"],
        ["press-2023-koaci"],
        { items: FESTIVAL_OBJECTIVES },
      ),
      sourced(
        "activites",
        ["Réflexion, gastronomie, beauté et création de mode."],
        [
          "press-2022-man-info",
          "press-2022-linfodrome-culinaire",
          "press-2022-linfodrome-sanga",
        ],
        {
          items: [
            "Colloque « Culture et religion »",
            "Concours culinaire de la gastronomie des 18 Montagnes",
            "Concours de beauté Sanga",
            "Concours du meilleur créateur de mode en pagne Dan",
          ],
        },
      ),
      sourced(
        "deroulement",
        [
          "Une semaine qui s'ouvre sur la réflexion et se poursuit par les concours.",
        ],
        [
          "press-2022-man-info",
          "press-2022-linfodrome-culinaire",
          "press-2022-linfodrome-sanga",
        ],
        {
          moments: [
            m(
              "Mercredi 7 décembre · Ouverture",
              "Le festival démarre à l'espace Nihidaley, au quartier Grand Gbapleu.",
            ),
            m(
              "Le colloque",
              "Les panels interrogent l'apport des religions révélées à la culture Dan ; le deuxième panel enregistre à lui seul 14 communications.",
            ),
            m(
              "Les concours",
              "Concours culinaire, concours de beauté Sanga et concours de création de mode mettent à l'honneur la gastronomie, la femme Dan et le pagne traditionnel.",
            ),
            m(
              "Clôture",
              "Le festival se referme dans la fête, autour des lauréats des concours et des arts vivants.",
              "editorial",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        ["Universitaires, religieux et experts interviennent au colloque :"],
        ["press-2022-man-info"],
        {
          items: [
            "Pr Cossi Gaston Ogui, professeur et prêtre : « Christianisme et culture »",
            "Dr Tiato Daniel Zan : la langue, la littérature orale et la musique Dan dans les cultes chrétiens",
            "Pasteur Kaya : la trajectoire du Dan, « du contact à la tolérance »",
            "Achille César Vah : les alliances Dan à l'épreuve des religions révélées",
          ],
        },
      ),
      editorial("expositions", [
        "Les stands du festival offrent une vitrine aux produits du terroir, à l'artisanat et aux créateurs de la région. La liste des exposants de cette édition reste à documenter.",
      ]),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      editorial("forum", [
        "Le festival poursuit son ambition économique en mettant en relation acteurs culturels, producteurs et partenaires. Le programme du forum de cette édition reste à documenter.",
      ]),
      sourced(
        "colloque",
        [
          "« Que peuvent apporter les religions révélées (christianisme, islam) à l'enrichissement de la culture du peuple Dan ? » La question du deuxième panel suscite 14 communications.",
          "Pour le Pr Ogui, l'inculturation ne suffit pas : il faut explorer le dialogue des cultures. Le Dr Zan voit dans l'usage de la langue et de la musique Dan dans les cultes une chance pour la survie de cette culture. L'expert Achille César Vah montre que les alliances Dan ont su s'adapter pour survivre.",
        ],
        ["press-2022-man-info"],
      ),
      sourced(
        "animations",
        [
          "Le concours culinaire valorise le patrimoine gastronomique de la région des 18 Montagnes. Le concours Sanga célèbre la beauté de la femme Dan, et un concours récompense le meilleur créateur de mode du Tonkpi à partir du pagne Dan.",
        ],
        ["press-2022-linfodrome-culinaire", "press-2022-linfodrome-sanga"],
      ),
      editorial("spectacles", SPECTACLES_EDITORIAL),
      editorial("bilan", [
        "Sous le signe de la maturité, la cinquième édition approfondit la réflexion sur l'identité Dan face aux grandes religions, tout en consolidant les concours devenus des rendez-vous attendus. Les chiffres de fréquentation restent à documenter.",
      ]),
    ],
  },

  /* ───────────────────────── 2023 · 6e édition ───────────────────────── */
  {
    editionYear: 2023,
    sections: [
      sourced(
        "presentation",
        [
          "Du 13 au 17 décembre 2023, Man vibre au rythme de la sixième édition du Tonkpi Nihidaley. Le festival s'ouvre par un colloque et une conférence inaugurale au Centre Béthanie.",
          "Pour Albert Toikeusse Mabri, la question est posée : la culture Dan peut-elle être un produit d'appel touristique, la fondation de l'économie de la région ? « Nous y croyons », répond-il.",
        ],
        ["press-2023-man-info", "press-2023-koaci"],
      ),
      sourced(
        "theme",
        [
          "« Culture et tourisme ». L'édition met en lumière le potentiel touristique du Tonkpi : ses montagnes, ses forêts, ses villages et son patrimoine vivant.",
        ],
        ["press-2023-man-info", "press-2023-koaci"],
      ),
      sourced(
        "objectifs",
        [
          "Le commissaire général, le Pr Mathieu Lou Bamba, rappelle les trois objectifs opératoires du festival :",
        ],
        ["press-2023-koaci"],
        {
          items: FESTIVAL_OBJECTIVES,
        },
      ),
      sourced(
        "activites",
        ["Une édition riche en rencontres et en concours."],
        ["press-2023-koaci", "press-2023-faapa"],
        {
          items: [
            "Colloque et conférence inaugurale sur le tourisme durable",
            "Défilé de mode",
            "Animations pour les enfants et pour les femmes",
            "Jeux et sports patrimoniaux",
            "Concours de beauté Sunga",
            "Concours culinaire",
          ],
        },
      ),
      sourced(
        "deroulement",
        ["Cinq jours, de la conférence inaugurale aux concours."],
        ["press-2023-man-info", "press-2023-koaci", "press-2023-faapa"],
        {
          moments: [
            m(
              "Mercredi 13 décembre · Ouverture",
              "Conférence inaugurale au Centre Béthanie : « Quel tourisme pour un développement durable de la région du Tonkpi ? », en présence de nombreuses personnalités.",
            ),
            m(
              "Les jours suivants",
              "Défilé de mode, animations pour les enfants et les femmes, jeux et sports patrimoniaux animent le site du festival.",
            ),
            m(
              "Les concours",
              "Concours de beauté Sunga et concours culinaire, remporté par les compétitrices de Mahapleu.",
            ),
            m(
              "17 décembre · Clôture",
              "Le festival se referme après cinq jours de fête et de rencontres.",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "Le parrain de l'édition est Adama Bictogo, président de l'Assemblée nationale, représenté à l'ouverture.",
        ],
        ["press-2023-man-info", "press-2023-koaci"],
        {
          items: [
            "Albert Toikeusse Mabri, président du conseil régional du Tonkpi",
            "Albert Flindé, ministre-gouverneur du district des Montagnes",
            "Pierre Dimba N'Gou, ministre de la Santé, représentant le parrain",
            "Fatoumata Bictogo, invitée spéciale",
            "Dr N'dri Germain Aphing-Kouassi, secrétaire exécutif du Conseil national du tourisme",
            "Nicolas Gnamien Kablan, délégué régional du Conseil du café-cacao",
          ],
        },
      ),
      sourced(
        "expositions",
        [
          "Le Conseil du café-cacao prend une part active à l'édition et participe à la valorisation de la culture Dan sous toutes ses formes.",
        ],
        ["press-2023-koaci"],
      ),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      editorial("forum", [
        "Dans le prolongement du thème, les échanges économiques de l'édition se tournent vers le tourisme : faire des paysages et du patrimoine du Tonkpi une source d'activité et d'emplois. Le programme détaillé reste à documenter.",
      ]),
      sourced(
        "colloque",
        [
          "Animée par le Dr N'dri Germain Aphing-Kouassi, la conférence inaugurale pose la question d'un tourisme durable pour le Tonkpi. Le colloque aborde aussi les obstacles à la promotion de la culture Dan, comme l'interdiction de filmer ou de photographier certains masques traditionnels.",
          "Albert Toikeusse Mabri rappelle que, sous le président Houphouët-Boigny, des troupes de la région ont voyagé à l'étranger, et que nombre d'images de la promotion touristique ivoirienne viennent du Tonkpi.",
        ],
        ["press-2023-man-info"],
      ),
      sourced(
        "animations",
        [
          "Défilé de mode, animations pour les enfants et les femmes, jeux et sports patrimoniaux, concours Sunga et concours culinaire : les compétitrices de Mahapleu remportent le concours culinaire.",
        ],
        ["press-2023-koaci", "press-2023-faapa"],
      ),
      editorial("spectacles", SPECTACLES_EDITORIAL),
      sourced(
        "bilan",
        [
          "Selon Koaci, plus de 10 000 visiteurs et festivaliers ont pris part aux différentes activités de la sixième édition.",
        ],
        ["press-2023-koaci"],
      ),
    ],
  },

  /* ───────────────────────── 2024 · 7e édition ───────────────────────── */
  {
    editionYear: 2024,
    sections: [
      sourced(
        "presentation",
        [
          "Lancée à Abidjan le 27 juillet 2024, la septième édition se tient du 18 au 22 décembre à Man. Elle affirme le caractère panafricain du festival : des Dan venus de Guinée et du Liberia, des Igbô du Nigeria et les Agni se retrouvent dans le Tonkpi.",
          "« Nihidaley est un véritable symbole de rassemblement », déclare Albert Toikeusse Mabri lors du lancement.",
        ],
        ["press-2024-ivoir24", "press-2024-man-info", "press-2024-lepays225"],
      ),
      sourced(
        "theme",
        [
          "« Culture et intégration ». L'édition met l'accent sur l'unité entre les peuples et sur les échanges culturels entre communautés.",
        ],
        ["press-2024-ivoir24", "press-2024-lepays225"],
      ),
      sourced(
        "objectifs",
        [
          "Le festival poursuit ses objectifs permanents, avec cette année une attention particulière à la jeunesse :",
        ],
        ["press-2023-koaci", "press-2024-man-info"],
        {
          items: FESTIVAL_OBJECTIVES,
        },
      ),
      sourced(
        "activites",
        ["Cinq jours de festival entre réflexion, innovation et arts vivants."],
        ["press-2024-man-info", "press-2024-lepays225"],
        {
          items: [
            "Colloque",
            "Forum économique",
            "Stand d'innovations agricoles du CNRA",
            "Danses des masques échassiers",
            "Sortie du grand masque Guégonkpi",
          ],
        },
      ),
      sourced(
        "deroulement",
        ["Du lancement national à Abidjan à cinq jours de festival à Man."],
        ["press-2024-ivoir24", "press-2024-man-info", "press-2024-lepays225"],
        {
          moments: [
            m(
              "27 juillet · Lancement à Abidjan",
              "Lancement national à Cocody : le commissaire général présente une édition tournée vers l'intégration des peuples.",
            ),
            m(
              "Mercredi 18 décembre · Ouverture",
              "Le festival ouvre dans une ambiance festive. Le ministre de la Jeunesse annonce un fonds annuel de 100 millions de FCFA pour les projets des jeunes issus du festival. Masques échassiers et grand masque Guégonkpi émerveillent l'assistance.",
            ),
            m(
              "Pendant le festival",
              "Colloque et forum économique ; le CNRA présente ses innovations agricoles sur un stand très visité.",
            ),
            m(
              "22 décembre · Clôture",
              "Le festival se referme après cinq jours de rencontres entre les peuples.",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "L'ouverture réunit des membres du gouvernement et des représentants diplomatiques.",
        ],
        ["press-2024-ivoir24", "press-2024-man-info", "press-2024-lepays225"],
        {
          items: [
            "Albert Toikeusse Mabri, président du conseil régional du Tonkpi",
            "Mamadou Touré, ministre de la Jeunesse, de l'Emploi jeune et du Service civique",
            "Diplomates du Burkina Faso, du Liberia et de la Guinée, représentants de l'UEMOA",
            "Dan de Guinée et du Liberia, Igbô du Nigeria, peuple Agni",
          ],
        },
      ),
      sourced(
        "expositions",
        [
          "Le stand du Centre national de recherche agronomique (CNRA) présente des innovations agricoles majeures dans diverses spéculations et attire l'attention des visiteurs.",
        ],
        ["press-2024-lepays225"],
      ),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      sourced(
        "forum",
        [
          "Le CNRA participe au forum économique, qui renforce les liens entre culture et agriculture. À l'ouverture, le ministre de la Jeunesse annonce un fonds de 100 millions de FCFA, renouvelable chaque année, pour financer des projets de jeunes issus du festival, complété par 410,5 millions de FCFA de financements directs pour 910 jeunes.",
        ],
        ["press-2024-lepays225", "press-2024-man-info"],
      ),
      sourced(
        "colloque",
        [
          "Le colloque, auquel participe notamment le CNRA, nourrit la réflexion sur la culture et l'intégration des peuples.",
        ],
        ["press-2024-lepays225"],
      ),
      editorial("animations", ANIMATIONS_EDITORIAL),
      sourced(
        "spectacles",
        [
          "Les danses des masques échassiers et la sortie du grand masque Guégonkpi sont parmi les prestations les plus spectaculaires de l'édition.",
        ],
        ["press-2024-man-info"],
      ),
      sourced(
        "bilan",
        [
          "Pour Albert Toikeusse Mabri, l'annonce du fonds pour les jeunes est « un véritable cadeau de Noël pour notre région ». La présence de diplomates de la sous-région renforce le rayonnement international du festival.",
        ],
        ["press-2024-man-info"],
      ),
    ],
  },

  /* ───────────────────────── 2025 · 8e édition ───────────────────────── */
  {
    editionYear: 2025,
    sections: [
      sourced(
        "presentation",
        [
          "Le 28 juin 2025, à Latrille Events, aux Deux Plateaux (Abidjan), résonne le premier écho de la huitième édition. Un lancement départemental suit à Gbatongouin, avant le festival à Man en décembre.",
          "« Nihidaley est un instrument de développement. C'est un espace d'affaires, de mémoire, mais aussi d'avenir », déclare Albert Toikeusse Mabri, président du conseil d'administration du festival.",
        ],
        ["press-2025-lejourpile", "press-2025-lavenir"],
      ),
      sourced(
        "theme",
        [
          "« Culture et alliances interethniques ». Un appel au dialogue et à la cohésion nationale, qui célèbre les liens séculaires unissant les peuples.",
        ],
        ["press-2025-lejourpile"],
      ),
      sourced(
        "objectifs",
        ["Le festival poursuit ses objectifs permanents :"],
        ["press-2023-koaci"],
        { items: FESTIVAL_OBJECTIVES },
      ),
      sourced(
        "activites",
        ["Les composantes de l'édition, présentées lors du lancement :"],
        ["press-2025-lejourpile", "press-2025-lavenir"],
        {
          items: [
            "Colloque",
            "Forum économique",
            "Concours culinaire",
            "Compétition de beauté Sunga",
            "Exposition artisanale et produits du terroir",
          ],
        },
      ),
      sourced(
        "deroulement",
        ["Une édition lancée en trois temps."],
        ["press-2025-lejourpile", "press-2025-lavenir", "press-2025-aip"],
        {
          moments: [
            m(
              "28 juin · Lancement à Abidjan",
              "Cérémonie officielle à Latrille Events, devant des leaders politiques, diplomatiques, chefs traditionnels, artistes et membres de la diaspora.",
            ),
            m(
              "Lancement départemental à Gbatongouin",
              "Gbatongouin accueille la cérémonie de lancement départemental, moment d'émotion et de fierté collective.",
            ),
            m(
              "Décembre · Le festival à Man",
              "Les peuples du Gontougo, invités d'honneur, présentent leur identité culturelle à Man.",
            ),
            m(
              "Les temps forts",
              "Colloque, forum économique, concours culinaire, compétition Sunga et exposition artisanale composent la semaine. Le programme jour par jour reste à documenter.",
              "editorial",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "Les peuples du Gontougo sont les invités d'honneur de cette édition.",
        ],
        ["press-2025-aip", "press-2025-lejourpile"],
        {
          items: [
            "Albert Toikeusse Mabri, président du conseil d'administration du festival",
            "Peuples du Gontougo (invités d'honneur)",
            "Alfred Yaké, figure fédératrice saluée lors du lancement à Gbatongouin",
          ],
        },
      ),
      sourced(
        "expositions",
        [
          "L'exposition artisanale et la mise en avant des produits du terroir font partie des composantes annoncées de l'édition.",
        ],
        ["press-2025-lavenir", "press-2025-lejourpile"],
      ),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      sourced(
        "forum",
        [
          "Le forum économique illustre la conviction des organisateurs : la culture est une force économique et un levier d'innovation sociale.",
        ],
        ["press-2025-lejourpile"],
      ),
      editorial("colloque", [
        "Le colloque se penche sur les alliances interethniques, ces pactes anciens de solidarité et de plaisanterie qui unissent les peuples de Côte d'Ivoire. Le programme des communications reste à documenter.",
      ]),
      sourced(
        "animations",
        [
          "Concours culinaire et compétition de beauté Sunga font partie des temps forts de l'édition.",
        ],
        ["press-2025-lejourpile"],
      ),
      editorial("spectacles", SPECTACLES_EDITORIAL),
      sourced(
        "bilan",
        [
          "En célébrant les alliances interethniques, les organisateurs affirment la volonté de construire un avenir commun, enraciné dans le respect mutuel. Les chiffres de fréquentation de l'édition restent à documenter.",
        ],
        ["press-2025-lejourpile"],
      ),
    ],
  },

  /* ───────────────────────── 2026 · 9e édition ───────────────────────── */
  {
    editionYear: 2026,
    sections: [
      sourced(
        "presentation",
        [
          "La neuvième édition est lancée le samedi 25 juillet 2026 à l'Espace Latrille Event de Cocody. Elle se tient du 9 au 12 décembre 2026 à Man.",
          "Le Tonkpi Nihidaley s'est imposé comme l'un des plus importants festivals culturels de l'ouest de la Côte d'Ivoire : il valorise les traditions, les arts, les savoir-faire, les danses, les masques, la gastronomie et les richesses touristiques du Tonkpi.",
        ],
        ["press-2026-fratmat"],
      ),
      sourced(
        "theme",
        [
          "« Culture et communication ». À l'heure de la révolution numérique, les organisateurs réfléchissent aux moyens d'utiliser les médias traditionnels et les outils numériques pour faire connaître la culture Dan, notamment auprès des jeunes et au-delà des frontières ivoiriennes.",
        ],
        ["press-2026-fratmat"],
      ),
      sourced(
        "objectifs",
        ["Le festival poursuit ses objectifs permanents :"],
        ["press-2023-koaci"],
        { items: FESTIVAL_OBJECTIVES },
      ),
      sourced(
        "activites",
        ["Quatre jours de programme annoncés."],
        ["press-2026-fratmat", "press-2026-aip"],
        {
          items: [
            "Colloque d'ouverture « Culture et communication »",
            "Prestations artistiques et danses traditionnelles",
            "Expositions artisanales",
            "Conférences et concours culturels",
            "Espaces gastronomiques",
            "Circuits touristiques",
          ],
        },
      ),
      sourced(
        "deroulement",
        [
          "L'édition est en cours : ce récit sera complété au fil des journées.",
        ],
        ["press-2026-fratmat", "press-2026-aip"],
        {
          moments: [
            m(
              "25 juillet · Lancement à Cocody",
              "Cérémonie de lancement présidée par Albert Toikeusse Mabri, en présence d'élus, de cadres de la région, de chefs traditionnels et d'acteurs culturels.",
            ),
            m(
              "Mercredi 9 décembre · Ouverture",
              "Le festival s'ouvre par un colloque sur la culture et la communication au Centre Béthanie de Man.",
            ),
            m(
              "10 et 11 décembre",
              "Prestations artistiques, danses, expositions artisanales, concours culturels et espaces gastronomiques sont au programme annoncé.",
            ),
            m(
              "Samedi 12 décembre · Clôture",
              "Clôture de la neuvième édition.",
            ),
          ],
        },
      ),
      sourced(
        "invites",
        [
          "Le lancement réunit des personnalités du monde politique, culturel et traditionnel.",
        ],
        ["press-2026-fratmat"],
        {
          items: [
            "Albert Toikeusse Mabri, président du conseil d'administration du festival",
            "Pr Mariatou Koné, ministre de l'Éducation nationale et de l'Alphabétisation (lancement)",
            "Élus, cadres de la région et chefs traditionnels",
          ],
        },
      ),
      sourced(
        "expositions",
        [
          "Les expositions artisanales font partie du programme annoncé. Le festival se veut aussi une vitrine économique, favorisant les échanges entre communautés, partenaires et visiteurs.",
        ],
        ["press-2026-fratmat"],
      ),
      editorial("village-artisanal", VILLAGE_EDITORIAL),
      sourced(
        "forum",
        [
          "Vitrine économique, le festival favorise les échanges entre les communautés, les partenaires et les visiteurs.",
        ],
        ["press-2026-fratmat"],
      ),
      sourced(
        "colloque",
        [
          "Le festival s'ouvre le 9 décembre par un colloque consacré à la culture et à la communication, au Centre Béthanie de Man : comment raconter et transmettre la culture Dan à l'ère numérique ?",
        ],
        ["press-2026-aip", "press-2026-fratmat"],
      ),
      sourced(
        "animations",
        [
          "Concours culturels, espaces gastronomiques et circuits touristiques sont annoncés au programme.",
        ],
        ["press-2026-fratmat"],
      ),
      sourced(
        "spectacles",
        [
          "Prestations artistiques et danses traditionnelles rythment les quatre jours du festival.",
        ],
        ["press-2026-fratmat"],
      ),
      editorial("bilan", [
        "L'édition est en cours. Son bilan sera publié à l'issue du festival, à partir des chiffres et documents transmis par le comité d'organisation.",
      ]),
    ],
  },
];
