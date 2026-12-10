import type { Transition, Variants } from "framer-motion";

/** Courbe « premium » partagée par toutes les animations du site. */
export const easePremium = [0.22, 1, 0.36, 1] as const;

export const transitionBase: Transition = { duration: 0.8, ease: easePremium };

/** Apparition discrète : léger fondu et montée. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitionBase },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionBase },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitionBase },
};

/** Conteneur qui déclenche ses enfants en cascade. */
export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
});

export const motionVariants = { fadeUp, fadeIn, scaleIn } as const;
export type MotionPreset = keyof typeof motionVariants;
