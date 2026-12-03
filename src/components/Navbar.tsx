"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { Magnet } from "./ReactBits";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2"
    >
      <div className="flex items-center justify-between rounded-full border border-cream-display/20 bg-espresso-950/78 px-3 py-2 text-cream-100 shadow-[0_14px_40px_rgba(12,8,6,0.48)] backdrop-blur-xl">
        <a
          href="#top"
          className="group flex items-center gap-2.5 pl-1 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-display/30 bg-espresso-900 font-serif text-sm font-semibold text-cream-display shadow-[0_2px_0_#A46B3F] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-caramel-500 group-hover:text-cream-50">
            {PORTFOLIO_PROFILE.initials}
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cream-display">
            {PORTFOLIO_PROFILE.fullName}
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => setHoveredHref(link.href)}
              className="relative rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest text-cream-200 transition-colors hover:text-cream-50"
            >
              {hoveredHref === link.href && (
                <motion.span
                  layoutId="nav-hover-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-full bg-mocha-800/80"
                />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Magnet strength={0.2}>
            <a
              href="#contact"
              className="inline-block rounded-full bg-cream-display px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-espresso-950 shadow-[0_3px_0_#A46B3F] transition-all duration-200 hover:-translate-y-0.5 hover:bg-caramel-500 hover:text-cream-50"
            >
              Connect
            </a>
          </Magnet>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-display/20 bg-espresso-900 text-cream-display md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-4 w-4"
          >
            {mobileOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-cream-display/20 bg-espresso-950/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-cream-200 transition-colors hover:bg-mocha-800/60 hover:text-cream-display"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
