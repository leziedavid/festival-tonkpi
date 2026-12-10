import type { FaqItem } from "@/types";

/** Questions fréquentes. Les réponses « draft » sont à valider par le comité. */
export const faq: FaqItem[] = [
  {
    id: "lieu",
    question: "Où se déroule le festival ?",
    answer: "À Man, chef-lieu de la région du Tonkpi, dans l'ouest montagneux de la Côte d'Ivoire.",
    category: "pratique",
    status: "draft",
  },
  {
    id: "dates",
    question: "Quand a lieu la prochaine édition ?",
    answer: "Les dates sont annoncées sur ce site et sur les réseaux officiels du festival dès leur publication par le comité d'organisation.",
    category: "pratique",
    status: "draft",
  },
  {
    id: "origine",
    question: "Depuis quand le festival existe-t-il ?",
    answer: "La première édition s'est tenue en 2017, sur le thème « Culture et développement : enjeux et perspectives pour la région du Tonkpi ». Le festival a été initié par Albert Toikeusse Mabri.",
    category: "festival",
    status: "verified",
  },
  {
    id: "public",
    question: "À qui s'adresse le festival ?",
    answer: "À tous : familles, passionnés de culture, touristes, chercheurs, artistes, artisans et investisseurs. Des activités sont prévues pour les enfants.",
    category: "festival",
    status: "draft",
  },
  {
    id: "exposer",
    question: "Comment exposer ou vendre mes créations ?",
    answer: "Les artisans et créateurs peuvent candidater pour le marché artisanal et les espaces d'exposition depuis la page Participer.",
    category: "participation",
    status: "draft",
  },
  {
    id: "presse",
    question: "Comment obtenir une accréditation presse ?",
    answer: "Les journalistes peuvent adresser leur demande via l'espace Infos & Presse ou la page Contact.",
    category: "presse",
    status: "draft",
  },
];
