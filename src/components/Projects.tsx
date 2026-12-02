"use client";

import { useEffect, useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ArrowUpRightIcon, GitHubIcon, ProjectVisual } from "./Icons";

type FilterCategory = "All" | "Machine Learning" | "Deep Learning";

const FILTERS: FilterCategory[] = ["All", "Machine Learning", "Deep Learning"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-sand-400/70 bg-cream-100 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Filter */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-caramel-500">
              02 / Selected Projects
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-espresso-900 sm:text-4xl">
              Featured ML &amp; Deep Learning Work
            </h2>
            <p className="mt-3 max-w-xl text-base text-chestnut-700">
              End-to-end modeling projects spanning tabular regression,
              academic outcome analytics, and convolutional computer vision.
            </p>
          </div>

          <div
            className="inline-flex rounded-full border border-sand-400 bg-cream-200 p-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-espresso-900 text-cream-50 shadow-sm"
                      : "text-mocha-800 hover:text-espresso-900"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sand-400 bg-cream-50 transition-all duration-200 hover:-translate-y-1 hover:border-caramel-500/70 hover:shadow-[0_18px_40px_-20px_rgba(43,29,22,0.3)]"
            >
              {/* Visual Preview Header */}
              <div className="relative h-48 overflow-hidden border-b border-sand-400/80">
                <ProjectVisual slug={project.slug} />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-cream-50/30 bg-espresso-900/90 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-cream-50 backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-espresso-900">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-caramel-600">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-chestnut-700">
                  {project.summary}
                </p>

                {/* Key Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-sand-400/70 bg-cream-200/70 p-2.5 text-center">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-serif text-base font-semibold text-espresso-900">
                        {metric.value}
                      </p>
                      <p className="font-mono text-[10px] text-chestnut-700">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-cream-200 px-2.5 py-1 font-mono text-[11px] font-medium text-mocha-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center justify-between border-t border-sand-400/70 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso-900 transition-colors hover:text-caramel-500"
                  >
                    <span>Inspect Pipeline</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sand-400 bg-cream-100 px-3 py-1.5 text-xs font-medium text-mocha-800 transition-colors hover:border-espresso-900 hover:bg-espresso-900 hover:text-cream-50"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-sand-400 bg-cream-50 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand-400 pb-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-caramel-500">
                  {selectedProject.category} · {selectedProject.year}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-espresso-900 sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-chestnut-700">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand-400 bg-cream-200 text-espresso-900 transition-colors hover:bg-espresso-900 hover:text-cream-50"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-sand-400">
              <div className="h-44 w-full">
                <ProjectVisual slug={selectedProject.slug} />
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-mocha-800">
                  Problem Context
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-chestnut-700">
                  {selectedProject.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-mocha-800">
                  Modeling &amp; Pipeline Steps
                </h4>
                <ul className="mt-2 space-y-2.5">
                  {selectedProject.approach.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-relaxed text-chestnut-700"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-espresso-900 font-mono text-[10px] font-semibold text-cream-50">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-xl border border-sand-400 bg-cream-200/70 p-4 text-center">
                {selectedProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-serif text-xl font-semibold text-espresso-900">
                      {metric.value}
                    </p>
                    <p className="font-mono text-[11px] text-chestnut-700">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-sand-400 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-cream-200 px-2.5 py-1 font-mono text-xs text-mocha-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-espresso-900 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-caramel-500"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Repository</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
