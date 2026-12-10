import type { BusinessForum, InvestmentSector } from "@/types";

/**
 * Business Forum.
 * Le forum « Investir dans le Tonkpi » est confirmé pour 2017.
 * Les secteurs sont une proposition éditoriale fondée sur les objectifs du festival
 * (tourisme, culture, investissement) : à valider par le comité.
 */
export const investmentSectors: InvestmentSector[] = [
  {
    id: "tourisme",
    name: "Tourisme et hôtellerie",
    icon: "solar:mountains-linear",
    description: "Valoriser les montagnes, les cascades et les sites naturels du Tonkpi.",
    status: "draft",
  },
  {
    id: "industries-culturelles",
    name: "Industries culturelles et créatives",
    icon: "solar:palette-linear",
    description: "Artisanat, musique, spectacle vivant, audiovisuel et mode.",
    status: "draft",
  },
  {
    id: "agriculture",
    name: "Agriculture et agro-transformation",
    icon: "solar:leaf-linear",
    description: "Transformer localement les productions de la région.",
    status: "draft",
  },
  {
    id: "infrastructures",
    name: "Infrastructures et services",
    icon: "solar:buildings-2-linear",
    description: "Accueil, transport et services pour soutenir l'attractivité du territoire.",
    status: "draft",
  },
];

export const businessForums: BusinessForum[] = [
  {
    id: "forum-2017",
    editionYear: 2017,
    title: "Investir dans le Tonkpi",
    description: [
      "Organisé lors de la première édition, le forum économique « Investir dans le Tonkpi » a réuni acteurs publics et privés autour des opportunités de la région.",
    ],
    sectorIds: [],
    meetings: [],
    status: "verified",
  },
];
