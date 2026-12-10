import { siteConfig } from "@/config/site";

/** Page d'accueil provisoire : remplacée à l'étape 5 par la page complète. */
export default function HomePage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="text-sm tracking-[0.3em] uppercase opacity-70">Fondations en place</p>
      <h1 className="font-display text-4xl md:text-6xl">{siteConfig.name}</h1>
      <p className="max-w-xl text-lg opacity-80">{siteConfig.tagline}</p>
    </section>
  );
}
