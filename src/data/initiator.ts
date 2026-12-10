import type { Initiator } from "@/types";
import { photoAt } from "./photos.ts";

/**
 * Initiateur du festival.
 *
 * Seul le rôle d'initiateur est confirmé à ce jour. Biographie, parcours, photo
 * officielle et citation doivent être fournis ou validés par son cabinet :
 * aucune citation n'est attribuée sans source.
 */
export const initiator: Initiator = {
  id: "albert-toikeusse-mabri",
  name: "Albert Toikeusse Mabri",
  honorific: "Monsieur le Ministre",
  photo: photoAt("2026-mabri", "initiator/portrait.jpg", "45% 30%"),
  shortBio: "Homme d'État ivoirien, initiateur du Festival Tonkpi Nihidaley.",
  biography: [
    "Homme d'État ivoirien, Albert Toikeusse Mabri est l'initiateur du Festival Tonkpi Nihidaley, lancé en 2017 pour faire de la culture Dan un moteur du développement de la région du Tonkpi.",
  ],
  biographyStatus: "to-document",
  vision: [
    "Faire de la culture Dan le principal levier du développement économique, touristique et social de la région du Tonkpi.",
    "Mettre la culture au service de la cohésion sociale, de la paix et du rayonnement du Tonkpi en Côte d'Ivoire et au-delà.",
  ],
  visionStatus: "draft",
  roleInFestival: [
    "Initiateur du festival, il en porte la vision depuis la première édition de 2017 : une culture vivante, vecteur de développement, de paix et de fierté pour les populations du Tonkpi.",
  ],
  milestones: [
    {
      period: "2017",
      title: "Lancement du Festival Tonkpi Nihidaley",
      description: "Première édition sur le thème « Culture et développement : enjeux et perspectives pour la région du Tonkpi ».",
      status: "verified",
    },
  ],
  sources: [{ label: "Archives officielles du festival" }],
};
