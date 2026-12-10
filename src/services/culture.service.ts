import type { CultureChapter, CultureTopic, CultureTopicKey, Region, TouristSite } from "@/types";
import { cultureChapters, cultureTopics, region, touristSites } from "@/data/culture";

export async function getRegion(): Promise<Region> {
  return region;
}

export async function getCultureTopics(keys?: CultureTopicKey[]): Promise<CultureTopic[]> {
  return keys ? cultureTopics.filter((topic) => keys.includes(topic.key)) : cultureTopics;
}

export async function getTouristSites(): Promise<TouristSite[]> {
  return touristSites;
}

/** Chapitres de la page Culture Dan, avec leurs rubriques résolues dans l'ordre. */
export async function getCultureChapters(): Promise<(CultureChapter & { topics: CultureTopic[] })[]> {
  return cultureChapters.map((chapter) => ({
    ...chapter,
    topics: chapter.topicKeys.flatMap((key) => cultureTopics.find((topic) => topic.key === key) ?? []),
  }));
}
