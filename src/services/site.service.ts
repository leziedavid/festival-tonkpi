import { footerNavigation, mainNavigation } from "@/data/navigation";
import type { HomeContent, NavGroup, NavItem } from "@/types";
import { homeContent } from "@/data/home";

export async function getMainNavigation(): Promise<NavItem[]> {
  return mainNavigation;
}

export async function getFooterNavigation(): Promise<NavGroup[]> {
  return footerNavigation;
}


export async function getHomeContent(): Promise<HomeContent> {
  return homeContent;
}
