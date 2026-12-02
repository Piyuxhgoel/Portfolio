"use client";

import { useState } from "react";
import { STACK_ITEMS, type StackItem } from "@/data/portfolio";
import { StackBadgeIcon } from "./Icons";

type StackFilter = "All" | StackItem["category"];

const STACK_FILTERS: StackFilter[] = [
  "All",
  "Core Language",
  "Data & Visualization",
  "AI & Modeling",
];

export function Stack() {
  const [filter, setFilter] = useState<StackFilter>("All");

  const visibleItems =
    filter === "All"
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="stack"
      className="border-b border-sand-400/70 bg-cream-200/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-caramel-500">
              03 / Technical Stack
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-espresso-900 sm:text-4xl">
              Tools for Data Science &amp; Neural Modeling
            </h2>
            <p className="mt-3 max-w-2xl text-base text-chestnut-700">
              A focused scientific Python toolkit built for vector operations,
              exploratory statistical plotting, classical machine learning, and
              deep neural architectures.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {STACK_FILTERS.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "border-espresso-900 bg-espresso-900 text-cream-50"
                      : "border-sand-400 bg-cream-50 text-mocha-800 hover:border-caramel-500 hover:text-espresso-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stack Cards Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-sand-400 bg-cream-50 p-6 transition-all hover:-translate-y-0.5 hover:border-caramel-500/70 hover:shadow-[0_14px_32px_-20px_rgba(43,29,22,0.28)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-200 text-espresso-900 transition-colors group-hover:bg-espresso-900 group-hover:text-cream-50">
                      <StackBadgeIcon id={item.id} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-espresso-900">
                        {item.name}
                      </h3>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-caramel-600">
                        {item.category}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-sand-400 bg-cream-100 px-2.5 py-0.5 font-mono text-[10px] font-medium text-mocha-800">
                    {item.level}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-chestnut-700">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-sand-400/70 pt-4">
                {item.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-md bg-cream-200/90 px-2.5 py-1 font-mono text-[11px] text-mocha-800"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
