"use client";

import { useState } from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand-400/80 bg-cream-100/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="group flex items-center gap-3 text-espresso-900 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-espresso-900 font-serif text-sm font-semibold tracking-wider text-cream-50 transition-colors group-hover:bg-caramel-500">
            {PORTFOLIO_PROFILE.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-tight text-espresso-900">
              {PORTFOLIO_PROFILE.name}
            </span>
            <span className="block font-mono text-[11px] uppercase tracking-widest text-chestnut-700">
              ML &amp; Data Science
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-mocha-800 transition-colors hover:text-caramel-500"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-espresso-900 px-5 py-2 text-sm font-medium text-cream-50 transition-all hover:bg-caramel-500 hover:shadow-sm"
          >
            Let&apos;s Connect
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-sand-400 bg-cream-200 text-espresso-900 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-5 w-5"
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

      {mobileOpen && (
        <div className="border-t border-sand-400 bg-cream-50 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-mocha-800 transition-colors hover:bg-cream-200 hover:text-espresso-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
