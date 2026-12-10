"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { formatNumber } from "@/lib/format";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  /** Durée en millisecondes. */
  duration?: number;
  /** Ne pas formater (ex. une année : « 2017 » et non « 2 017 »). */
  raw?: boolean;
  className?: string;
}

/** Compteur qui s'anime à l'apparition ; valeur finale rendue côté serveur (SEO, sans JS). */
export function AnimatedCounter({ value, prefix, suffix, duration = 1600, raw = false, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    let start: number | undefined;
    const tick = (time: number) => {
      start ??= time;
      const progress = Math.min((time - start) / duration, 1);
      setDisplay(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span className="tabular-nums">{raw ? display : formatNumber(display)}</span>
      {suffix}
    </span>
  );
}
