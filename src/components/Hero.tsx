import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-sand-400/70 bg-cream-100 py-16 sm:py-24"
    >
      {/* Subtle warm editorial grid & radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(164, 107, 63, 0.16), transparent 48%), linear-gradient(to right, rgba(107, 78, 61, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(107, 78, 61, 0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
        {/* Left: Editorial copy */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sand-400 bg-cream-200/90 px-4 py-1.5 text-xs font-medium text-mocha-800">
            <span className="h-2 w-2 rounded-full bg-caramel-500" />
            <span>{PORTFOLIO_PROFILE.availability}</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-espresso-900 sm:text-5xl lg:text-[3.4rem]">
            {PORTFOLIO_PROFILE.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-chestnut-700 sm:text-lg">
            {PORTFOLIO_PROFILE.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-espresso-900 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-caramel-500"
            >
              <span>Explore Projects</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-chestnut-700/40 bg-cream-50 px-6 py-3 text-sm font-semibold text-espresso-900 transition-all hover:border-espresso-900 hover:bg-cream-200"
            >
              <MailIcon className="h-4 w-4 text-caramel-500" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Important Quick Links */}
          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-sand-400/80 pt-6 text-sm text-mocha-800">
            <span className="font-mono text-xs uppercase tracking-wider text-chestnut-700">
              Connect:
            </span>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-espresso-900 transition-colors hover:text-caramel-500"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-espresso-900 transition-colors hover:text-caramel-500"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-2 font-medium text-espresso-900 transition-colors hover:text-caramel-500"
            >
              <MailIcon className="h-4 w-4" />
              <span>{PORTFOLIO_PROFILE.email}</span>
            </a>
          </div>
        </div>

        {/* Right: Cream & Brown ML Notebook / Model Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-sand-400 bg-cream-50 p-6 shadow-[0_20px_50px_-24px_rgba(43,29,22,0.28)]">
            <div className="flex items-center justify-between border-b border-sand-400/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-espresso-900" />
                <span className="h-2.5 w-2.5 rounded-full bg-caramel-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-sand-400" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-chestnut-700">
                experiment_summary.ipynb
              </span>
            </div>

            {/* Mini loss & accuracy visual */}
            <div className="mt-5 rounded-xl bg-espresso-900 p-4 text-cream-100">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-cream-300">
                  Validation Convergence
                </span>
                <span className="rounded-full bg-caramel-500/25 px-2.5 py-0.5 font-mono text-[11px] text-cream-50">
                  CNN · 94.8% acc
                </span>
              </div>

              <svg
                viewBox="0 0 320 115"
                className="mt-3 h-28 w-full"
                aria-label="Training loss decreasing and accuracy increasing curve"
              >
                <g stroke="#4A3428" strokeWidth="1" strokeDasharray="3 3">
                  <line x1="16" y1="22" x2="304" y2="22" />
                  <line x1="16" y1="56" x2="304" y2="56" />
                  <line x1="16" y1="90" x2="304" y2="90" />
                </g>
                {/* Accuracy curve (cream) */}
                <path
                  d="M20 88 C 70 84, 110 48, 165 36 C 215 26, 260 22, 300 20"
                  fill="none"
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Loss curve (caramel) */}
                <path
                  d="M20 24 C 68 30, 112 64, 165 77 C 215 86, 260 89, 300 91"
                  fill="none"
                  stroke="#A46B3F"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
                <circle cx="300" cy="20" r="4" fill="#FAF6F0" />
                <circle cx="300" cy="91" r="3.5" fill="#A46B3F" />
              </svg>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-cream-300">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-1.5 w-3 rounded bg-cream-100" />
                  Val Accuracy
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-1.5 w-3 rounded bg-caramel-500" />
                  Training Loss
                </span>
              </div>
            </div>

            {/* Key Stack & Project Metrics */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-sand-400/80 bg-cream-200/70 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-chestnut-700">
                  House Price
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-espresso-900">
                  0.91 R²
                </p>
              </div>
              <div className="rounded-xl border border-sand-400/80 bg-cream-200/70 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-chestnut-700">
                  Student ML
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-espresso-900">
                  93.4%
                </p>
              </div>
              <div className="rounded-xl border border-sand-400/80 bg-cream-200/70 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-chestnut-700">
                  Core Stack
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-espresso-900">
                  Python
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
