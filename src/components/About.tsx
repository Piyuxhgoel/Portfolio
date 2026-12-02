import { ABOUT_HIGHLIGHTS, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-sand-400/70 bg-cream-200/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Narrative */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-caramel-500">
              01 / About Me
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-espresso-900 sm:text-4xl">
              Grounded in statistics, focused on real-world generalization.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-chestnut-700">
              I&apos;m {PORTFOLIO_PROFILE.name}, a machine learning and data
              science practitioner passionate about converting messy,
              high-dimensional datasets into clear visual insights and reliable
              predictive systems.
            </p>
            <p className="mt-4 text-base leading-relaxed text-chestnut-700">
              Whether modeling residential property valuations, uncovering what
              drives student academic outcomes, or training convolutional neural
              networks for image recognition, I emphasize clean data pipelines,
              transparent diagnostics, and reproducible code.
            </p>

            <div className="mt-8 rounded-2xl border border-sand-400 bg-cream-50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-chestnut-700">
                    Current Focus
                  </p>
                  <p className="mt-1 font-medium text-espresso-900">
                    Applied ML, Statistical EDA &amp; Deep Vision
                  </p>
                </div>
                <span className="rounded-full bg-cream-300 px-3 py-1 font-mono text-xs font-medium text-mocha-800">
                  Python 3.x
                </span>
              </div>
            </div>
          </div>

          {/* Right column: 3 Discipline Cards */}
          <div className="grid gap-4 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-sand-400 bg-cream-50 p-6 transition-all hover:border-caramel-500/60 hover:shadow-[0_12px_30px_-18px_rgba(43,29,22,0.25)]"
              >
                <div className="flex items-start gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso-900 font-mono text-sm font-semibold text-cream-50 transition-colors group-hover:bg-caramel-500">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-espresso-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-chestnut-700">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
