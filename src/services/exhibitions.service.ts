import type { Artisan, BusinessForum, Exhibition, InvestmentSector, Speaker, Testimonial, Village } from "@/types";
import { artisans, exhibitions, villages } from "@/data/exhibitions";
import { businessForums, investmentSectors } from "@/data/business";
import { speakers } from "@/data/speakers";
import { testimonials } from "@/data/testimonials";

export async function getExhibitions(): Promise<Exhibition[]> {
  return exhibitions;
}

export async function getArtisans(): Promise<Artisan[]> {
  return artisans;
}

export async function getVillages(): Promise<Village[]> {
  return villages;
}

export async function getSpeakers(editionYear?: number): Promise<Speaker[]> {
  return editionYear ? speakers.filter((s) => s.editionYears.includes(editionYear)) : speakers;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials;
}

export async function getBusinessForums(): Promise<BusinessForum[]> {
  return [...businessForums].sort((a, b) => b.editionYear - a.editionYear);
}

export async function getInvestmentSectors(): Promise<InvestmentSector[]> {
  return investmentSectors;
}
