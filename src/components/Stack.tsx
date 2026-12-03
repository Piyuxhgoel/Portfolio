"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STACK_ITEMS } from "@/data/portfolio";
import { Stack3DIcon } from "./Icons";
import { BlurText, Magnet } from "./ReactBits";

export function Stack() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="stack"
      className="border-b border-sand-400/70 bg-cream-200/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-caramel-500">
            03 / Technical Stack
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-espresso-900 sm:text-4xl">
            <BlurText text="Core Stack & 3D Toolkit" />
          </h2>
          <p className="mt-3 text-sm text-chestnut-700 sm:text-base">
            Hover any 3D icon to explore the tools powering my pipelines.
          </p>
        </div>

        {/* Pure Icon-Focused 3D Floating Dock / Showcase */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {STACK_ITEMS.map((item, idx) => {
            const isHovered = hoveredId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative flex flex-col items-center"
              >
                {/* Floating Hover Label Tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: -12, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.9 }}
                      transition={{ type: "spring", stiffness: 360, damping: 24 }}
                      className="pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-full bg-espresso-900 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-cream-50 shadow-lg"
                    >
                      {item.name}
                    </motion.div>
                  )}
                </AnimatePresence>

                <Magnet strength={0.28}>
                  <motion.div
                    whileHover={{
                      y: -12,
                      scale: 1.12,
                      rotateX: 10,
                      rotateY: -8,
                    }}
                    transition={{ type: "spring", stiffness: 340, damping: 20 }}
                    style={{ perspective: 800, transformStyle: "preserve-3d" }}
                    aria-label={item.name}
                    className="group relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-3xl border border-sand-400/90 bg-gradient-to-b from-cream-50 to-cream-200 shadow-[0_8px_0_#DFD3C3,0_18px_32px_-14px_rgba(43,29,22,0.28)] transition-colors duration-300 hover:border-caramel-500 hover:shadow-[0_12px_0_#A46B3F,0_28px_42px_-14px_rgba(43,29,22,0.42)] sm:h-28 sm:w-28"
                  >
                    {/* Subtle inner cream rim gloss */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 rounded-[1.15rem] border border-white/70"
                    />
                    <Stack3DIcon
                      id={item.id}
                      className="h-14 w-14 transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16"
                    />
                  </motion.div>
                </Magnet>

                <span className="mt-4 font-mono text-xs font-medium tracking-wide text-mocha-800 transition-colors">
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
