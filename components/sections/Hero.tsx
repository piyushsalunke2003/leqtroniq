"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "@/components/Buttons";
import { ApertureIcon } from "@/components/ApertureIcon";

const lineVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 0.9, 0.24, 1] as const },
  }),
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-bg px-5 pt-24 pb-16 sm:px-8">
      <div
        className={`pointer-events-none absolute -top-1/4 left-1/2 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full ${
          shouldReduceMotion ? "" : "animate-drift"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 45%, transparent 70%)",
        }}
      />
      <div className="film-grain" />

      <ApertureIcon className="pointer-events-none absolute right-[-6%] top-[8%] h-[46vw] max-h-125 w-[46vw] max-w-125 opacity-70 sm:right-[-2%] lg:right-[4%]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8">
        <h1 className="max-w-3xl text-balance font-serif text-5xl leading-[1.05] text-text sm:text-6xl lg:text-7xl">
          <motion.span
            className="block overflow-hidden"
            initial="hidden"
            animate="visible"
          >
            <motion.span className="block" custom={0.1} variants={lineVariants}>
              Every frame,
            </motion.span>
          </motion.span>
          <motion.span
            className="block overflow-hidden"
            initial="hidden"
            animate="visible"
          >
            <motion.span className="block" custom={0.3} variants={lineVariants}>
              an obsession.
            </motion.span>
          </motion.span>
        </h1>

        <motion.p
          className="max-w-md text-base leading-relaxed text-text-dim sm:text-lg"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 0.9, 0.24, 1] }}
        >
          Cinematic cameras engineered for creators who never stop shooting —
          from Bandra rooftops to Ladakh passes.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-4"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 0.9, 0.24, 1] }}
        >
          <PrimaryButton href="#lineup">Explore Cameras</PrimaryButton>
          <SecondaryButton href="#shot">Watch Films</SecondaryButton>
        </motion.div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={shouldReduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.28em] text-text-faint">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-text-faint to-transparent" />
      </motion.div>
    </section>
  );
}
