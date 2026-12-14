"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Layers, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

function ProjectRow({ project, index }: { project: ProjectItem; index: number }) {
  const [viewMode, setViewMode] = useState<"impact" | "architecture">("impact");

  const tagHighlight =
    index === 0
      ? "bg-[#d8fa7f]"
      : index === 1
        ? "bg-[#f9c8e4]"
        : "bg-[#fde68a]";

  return (
    <article className="grid grid-cols-1 gap-8 border-t border-zinc-900/12 py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12">
      {/* Left Column: Meta, Title & Metrics */}
      <div className="lg:col-span-5">
        <span
          className={`inline-block rounded-md border border-zinc-900 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-zinc-950 ${tagHighlight}`}
        >
          0{index + 1} / {project.category}
        </span>

        <h3 className="font-serif-editorial mt-4 text-2xl font-bold text-zinc-950 sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-zinc-500">{project.subtitle}</p>

        {/* Inline Key Metrics */}
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-zinc-900/10 py-4">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-[11px] font-medium text-zinc-500">{metric.label}</dt>
              <dd className="font-serif-editorial text-xl font-bold text-zinc-950">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-zinc-900"
          >
            <Github className="h-3.5 w-3.5" />
            View Repository
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Right Column: Summary, Interactive Highlights/Architecture & Stack */}
      <div className="lg:col-span-7">
        <p className="text-base leading-relaxed text-zinc-700">{project.summary}</p>

        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("impact")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === "impact"
                ? "border border-zinc-900 bg-zinc-900 text-white"
                : "border border-zinc-300 bg-white text-zinc-600 hover:border-zinc-900"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Key Highlights
          </button>
          <button
            type="button"
            onClick={() => setViewMode("architecture")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === "architecture"
                ? "border border-zinc-900 bg-zinc-900 text-white"
                : "border border-zinc-300 bg-white text-zinc-600 hover:border-zinc-900"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Architecture
          </button>
        </div>

        <div className="mt-5">
          {viewMode === "impact" ? (
            <ul className="space-y-2.5 text-sm text-zinc-700">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ol className="space-y-2.5">
              {project.architecture.map((step, stepIndex) => (
                <li
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-2.5"
                >
                  <span className="font-mono-code text-xs font-bold text-zinc-400">
                    0{stepIndex + 1}
                  </span>
                  <span className="font-mono-code text-xs text-zinc-800">{step}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono-code text-[11px] text-zinc-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-28">
      <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Selected Work
          </p>
          <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-zinc-950 sm:text-4xl">
            Featured{" "}
            <span className="rounded-md bg-[#d8fa7f] px-2.5 py-0.5">Projects</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-600">
          Production-style distributed backends, AI security tooling, and
          multi-tenant full-stack platforms—all containerized with Docker Compose.
        </p>
      </div>

      <div>
        {PROJECTS.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
