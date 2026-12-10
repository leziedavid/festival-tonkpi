"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";
import { motionVariants, stagger, type MotionPreset } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Effet d'apparition. */
  preset?: MotionPreset;
  /** Délai en secondes. */
  delay?: number;
  as?: "div" | "li" | "article" | "span" | "figure";
}

/** Fait apparaître son contenu lorsqu'il entre dans l'écran (une seule fois). */
export function Reveal({ children, className, preset = "fadeUp", delay = 0, as = "div" }: RevealProps) {
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={motionVariants[preset]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Component>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Intervalle entre chaque enfant, en secondes. */
  interval?: number;
  as?: "div" | "ul" | "ol";
}

/** Révèle ses enfants <RevealItem /> en cascade (grilles de cartes, listes). */
export function RevealGroup({ children, className, interval = 0.08, as = "div" }: RevealGroupProps) {
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={stagger(0, interval)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Component>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  preset?: MotionPreset;
  as?: "div" | "li" | "article";
}

export function RevealItem({ children, className, preset = "fadeUp", as = "div" }: RevealItemProps) {
  const Component = m[as];
  return (
    <Component className={className} variants={motionVariants[preset]}>
      {children}
    </Component>
  );
}
