import type { CultureTopic, CultureTopicKey, Region, TouristSite } from "@/types";
import { cultureTopics, region, touristSites } from "@/data/culture";

export async function getRegion(): Promise<Region> {
  return region;
}

export async function getCultureTopics(keys?: CultureTopicKey[]): Promise<CultureTopic[]> {
  return keys ? cultureTopics.filter((topic) => keys.includes(topic.key)) : cultureTopics;
}

export async function getTouristSites(): Promise<TouristSite[]> {
  return touristSites;
}
