import type { FestivalInfo, ParticipationOption, ParticipationStep } from "@/types";
import { photoAt } from "./photos.ts";

/**
 * Fiche d'identité du festival.
 * Contacts et réseaux sociaux : à renseigner par le comité (aucune valeur inventée).
 */
export const festival: FestivalInfo = {
  name: "Festival Tonkpi Nihidaley",
  shortName: "Tonkpi Nihidaley",
  tagline: "Le Festival des Arts et de la Culture Dan",
  foundedYear: 2017,
  location: { city: "Man", region: "Tonkpi", country: "Côte d'Ivoire" },
  nameMeaningStatus: "to-document",
  mission: [
    "Le Festival Tonkpi Nihidaley célèbre les arts et la culture du peuple Dan au cœur des montagnes de Man. Depuis 2017, il fait de la culture un levier de développement économique, touristique et social pour la région du Tonkpi.",
    "Chaque édition réunit autorités coutumières, artistes, artisans, chercheurs, investisseurs et visiteurs autour d'un thème qui relie le patrimoine aux défis d'aujourd'hui.",
  ],
  values: [
    { title: "Transmettre", description: "Préserver et partager le patrimoine Dan avec les jeunes générations.", icon: "solar:book-bookmark-linear" },
    { title: "Rassembler", description: "Faire de la culture un ciment de cohésion sociale et de paix.", icon: "solar:users-group-rounded-linear" },
    { title: "Développer", description: "Attirer visiteurs et investisseurs vers le Tonkpi.", icon: "solar:graph-up-linear" },
    { title: "Rayonner", description: "Positionner le Tonkpi comme une destination culturelle majeure.", icon: "solar:star-shine-linear" },
  ],
  currentEditionYear: 2026,
  heroImage: photoAt("2019-defile-masques", "banners/accueil/01.jpg"),
  heroImages: [
    // Les trois photos les plus définies (≈ 1 300 px) : une photo plus petite paraîtrait floue en plein écran.
    photoAt("2019-defile-masques", "banners/accueil/01.jpg"),
    photoAt("2017-danse-femmes", "banners/accueil/02.jpg"),
    photoAt("2017-danseurs-percussions", "banners/accueil/03.jpg"),
  ],
  introImages: [photoAt("2017-masque-echasses", "banners/festival/diptyque-1.jpg"), photoAt("2019-accueil-danse", "banners/festival/diptyque-2.jpg", "40% 50%")],
  contacts: [],
  socials: [],
};

/** Façons de participer au festival (page Participer). */
export const participationOptions: ParticipationOption[] = [
  {
    id: "visiteur",
    title: "Visiteur",
    icon: "solar:ticket-linear",
    description: "Vivez les spectacles, les masques, les concerts et le village du festival.",
    cta: { label: "Voir le programme", href: "/programme" },
  },
  {
    id: "exposant",
    title: "Artisan et exposant",
    icon: "solar:shop-2-linear",
    description: "Présentez vos créations au marché artisanal et dans les espaces d'exposition.",
    cta: { label: "Proposer ma candidature", href: "/contact?objet=exposant" },
  },
  {
    id: "partenaire",
    title: "Partenaire et sponsor",
    icon: "solar:hand-shake-linear",
    description: "Associez votre marque à un événement culturel majeur de l'Ouest ivoirien.",
    cta: { label: "Nous contacter", href: "/contact?objet=partenariat" },
  },
  {
    id: "investisseur",
    title: "Investisseur",
    icon: "solar:case-round-linear",
    description: "Rencontrez les acteurs économiques du Tonkpi lors du Business Forum.",
    cta: { label: "Découvrir le forum", href: "/business-forum" },
  },
  {
    id: "media",
    title: "Média",
    icon: "solar:microphone-3-linear",
    description: "Demandez votre accréditation et accédez aux ressources presse.",
    cta: { label: "Espace presse", href: "/presse" },
  },
  {
    id: "benevole",
    title: "Bénévole",
    icon: "solar:heart-angle-linear",
    description: "Rejoignez les équipes qui font vivre le festival.",
    cta: { label: "Rejoindre l'équipe", href: "/contact?objet=benevole" },
  },
];

/** Démarche de participation, affichée sur la page Participer. */
export const participationSteps: ParticipationStep[] = [
  { title: "Choisissez votre profil", description: "Visiteur, exposant, partenaire, investisseur, média ou bénévole." },
  { title: "Écrivez au comité", description: "Présentez votre projet ou votre demande depuis la page Contact." },
  { title: "Le comité vous répond", description: "L'équipe d'organisation revient vers vous avec les modalités de participation." },
];
