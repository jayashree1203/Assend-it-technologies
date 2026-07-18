"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * A single continuous circuit trace with node dots, echoing the logo's
 * crossing diagonal and the dotted "i". Used as the hero signature element.
 */
export default function TraceLine({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 1000 240"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M0 200 L220 200 L320 60 L420 200 L520 60 L560 60 L640 160 L760 40 L1000 40"
        stroke="#1B54E8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
      {[
        [220, 200],
        [320, 60],
        [420, 200],
        [520, 60],
        [640, 160],
        [760, 40],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={5}
          fill="#1B54E8"
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
        />
      ))}
    </svg>
  );
}
