import type {
  ContactSubject,
  FaqItem,
  FestivalInfo,
  Initiator,
  ParticipationOption,
  ParticipationStep,
  Statistic,
  TimelineEntry,
} from "@/types";
import {
  festival,
  participationOptions,
  participationSteps,
} from "@/data/festival";
import { initiator } from "@/data/initiator";
import { contactShortcuts, contactSubjects } from "@/data/contact";
import { faq } from "@/data/faq";
import { festivalStatistics, pressStatistics } from "@/data/statistics";
import { timeline } from "@/data/timeline";

export async function getFestival(): Promise<FestivalInfo> {
  return festival;
}

export async function getInitiator(): Promise<Initiator> {
  return initiator;
}

export async function getFaq(
  category?: FaqItem["category"],
): Promise<FaqItem[]> {
  return category ? faq.filter((item) => item.category === category) : faq;
}

export async function getFestivalStatistics(): Promise<Statistic[]> {
  return festivalStatistics;
}

export async function getTimeline(): Promise<TimelineEntry[]> {
  return [...timeline].sort((a, b) => a.year - b.year);
}

export async function getParticipationOptions(): Promise<
  ParticipationOption[]
> {
  return participationOptions;
}

export async function getParticipationSteps(): Promise<ParticipationStep[]> {
  return participationSteps;
}

export async function getContactSubjects(): Promise<ContactSubject[]> {
  return contactSubjects;
}

/** Raccourcis de la page Contact vers les pages dédiées. */
export async function getContactShortcuts(): Promise<ParticipationOption[]> {
  return contactShortcuts;
}

/** Chiffres relayés par la presse (page /presse). */
export async function getPressStatistics(): Promise<Statistic[]> {
  return pressStatistics;
}
