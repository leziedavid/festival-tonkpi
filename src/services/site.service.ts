import type { NavGroup, NavItem } from "@/types";
import { footerNavigation, mainNavigation } from "@/data/navigation";

export async function getMainNavigation(): Promise<NavItem[]> {
  return mainNavigation;
}

export async function getFooterNavigation(): Promise<NavGroup[]> {
  return footerNavigation;
}
