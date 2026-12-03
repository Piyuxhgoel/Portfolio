"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { FloatingElement, Magnet } from "./ReactBits";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-espresso-950 pt-20 text-cream-display"
    >
      {/* Subtle warm roasted-espresso ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(92, 63, 46, 0.45) 0%, rgba(24, 17, 13, 0.98) 72%)",
        }}
      />

      {/* Soft ambient levitation shadow beneath floating typography */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [0.95, 1.04, 0.95] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-[48%] h-44 w-[72vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-caramel-500/20 blur-3xl"
      />

      {/* Top Corner Metadata Row */}
      <div className="relative z-40 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-6 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-xs font-medium tracking-wide text-cream-display/90 sm:text-sm">
            {PORTFOLIO_PROFILE.role}
          </p>
        </motion.div>

        <Magnet strength={0.22}>
          <motion.a
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            href="#projects"
            aria-label="Jump to projects"
            className="group inline-flex items-center gap-3 text-cream-display/85 transition-colors hover:text-caramel-500"
          >
            <span className="hidden font-mono text-[11px] uppercase tracking-widest sm:inline">
              Selected Work
            </span>
            <svg
              viewBox="0 0 88 18"
              fill="none"
              className="h-4 w-16 transition-transform duration-300 group-hover:translate-x-2 sm:w-20"
              aria-hidden="true"
            >
              <line
                x1="2"
                y1="9"
                x2="84"
                y2="9"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M77 3L84.5 9L77 15"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>
        </Magnet>
      </div>

      {/* Centerpiece: Floating-in-Air PIYUXH GOEL Typography + Portrait + Outlined Stroke Overlay */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-end justify-center px-4 pt-4 sm:px-6">
        <div className="relative flex w-full items-center justify-center pb-14 sm:pb-16 md:pb-20">
          {/* Layer 1 (Back): Solid Cream Floating PIYUXH GOEL Display Typography */}
          <FloatingElement
            amplitude={11}
            duration={5.2}
            className="pointer-events-none relative z-10 w-full select-none"
          >
            <motion.h1
              initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap text-center font-display uppercase leading-[0.86] tracking-[-0.01em] text-cream-display drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
              style={{
                fontSize: "clamp(3rem, 13.8vw, 11.5rem)",
              }}
            >
              {PORTFOLIO_PROFILE.fullName}
            </motion.h1>
          </FloatingElement>

          {/* Layer 2 (Middle): Portrait Cutout */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-end justify-center"
          >
            <Image
              src="/images/piyush-cutout.png"
              alt="Portrait of Piyuxh Goel"
              width={736}
              height={736}
              priority
              className="h-[340px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.75)] sm:h-[430px] md:h-[500px] lg:h-[545px]"
            />
          </motion.div>

          {/* Layer 3 (Front): Outlined Cream Floating PIYUXH GOEL Stroke Overlapping Portrait */}
          <FloatingElement
            amplitude={11}
            duration={5.2}
            className="pointer-events-none absolute inset-x-0 z-30 select-none"
          >
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="portfolio-stroke-text block whitespace-nowrap text-center font-display uppercase leading-[0.86] tracking-[-0.01em]"
              style={{
                fontSize: "clamp(3rem, 13.8vw, 11.5rem)",
              }}
            >
              {PORTFOLIO_PROFILE.fullName}
            </motion.span>
          </FloatingElement>
        </div>
      </div>

      {/* Bottom vignette + Corner Identity Row */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-espresso-950 via-espresso-950/85 to-transparent"
      />

      <div className="relative z-40 mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-6 pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <p className="font-serif text-xl font-semibold tracking-wide text-cream-display sm:text-2xl">
            {PORTFOLIO_PROFILE.fullName}
          </p>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cream-300">
            Python · NumPy · Pandas · ML · Deep Learning
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <Magnet strength={0.22}>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 rounded-full border border-cream-display/25 bg-espresso-900/85 px-4 py-1.5 text-xs font-medium text-cream-display transition-all duration-200 hover:-translate-y-0.5 hover:border-caramel-500 hover:bg-caramel-500 hover:text-cream-50 hover:shadow-[0_8px_20px_rgba(164,107,63,0.35)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </Magnet>

          <Magnet strength={0.22}>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 rounded-full border border-cream-display/25 bg-espresso-900/85 px-4 py-1.5 text-xs font-medium text-cream-display transition-all duration-200 hover:-translate-y-0.5 hover:border-caramel-500 hover:bg-caramel-500 hover:text-cream-50 hover:shadow-[0_8px_20px_rgba(164,107,63,0.35)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </Magnet>

          <a
            href="#about"
            className="hidden font-mono text-xs tracking-wide text-cream-display/85 transition-colors hover:text-caramel-500 sm:inline-flex sm:items-center sm:gap-1.5"
          >
            <span>{PORTFOLIO_PROFILE.siteLabel}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
