"use client";

import { motion, useReducedMotion } from "framer-motion";

const BLADES = Array.from({ length: 6 }, (_, i) => i * 60);

export function ApertureIcon({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g className={shouldReduceMotion ? "" : "animate-slow-spin"} style={{ transformOrigin: "120px 120px" }}>
        {BLADES.map((angle) => (
          <rect
            key={angle}
            x="108"
            y="18"
            width="24"
            height="76"
            rx="7"
            fill="#141414"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
            transform={`rotate(${angle} 120 120)`}
          />
        ))}
      </g>
      <motion.circle
        cx="120"
        cy="120"
        r="104"
        fill="none"
        stroke="#F5F5F5"
        strokeWidth="1"
        initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 0.9, 0.24, 1], delay: 0.2 }}
      />
      <circle cx="120" cy="120" r="46" fill="#0A0A0A" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
    </svg>
  );
}
