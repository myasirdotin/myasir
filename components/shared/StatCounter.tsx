"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import type { Stat } from "@/types";

export function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, stat.value, { duration: 1.2, ease: "easeOut" });
    return controls.stop;
  }, [isInView, count, stat.value]);

  return (
    <p
      ref={ref}
      className="font-display text-4xl font-semibold text-emerald sm:text-5xl dark:text-gold-soft"
    >
      <motion.span>{rounded}</motion.span>
      {stat.suffix}
    </p>
  );
}
