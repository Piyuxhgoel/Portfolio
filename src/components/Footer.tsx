import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-mocha-800 bg-espresso-950 py-8 text-cream-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs sm:flex-row">
        <p className="font-mono">
          © 2026 {PORTFOLIO_PROFILE.name} · Built with Next.js &amp; Tailwind CSS
        </p>
        <div className="flex items-center gap-6">
          <a href="#about" className="transition-colors hover:text-cream-50">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-cream-50">
            Projects
          </a>
          <a href="#stack" className="transition-colors hover:text-cream-50">
            Stack
          </a>
          <a
            href="#top"
            className="font-mono text-caramel-500 transition-colors hover:text-cream-50"
          >
            ↑ Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
