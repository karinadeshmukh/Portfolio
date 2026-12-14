"use client";

import { useState } from "react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  const visibleGroups =
    selectedGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-28">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Capabilities
          </p>
          <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-zinc-950 sm:text-4xl">
            Skills &amp;{" "}
            <span className="rounded-md bg-[#f9c8e4] px-2.5 py-0.5">Tech Stack</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup("all")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              selectedGroup === "all"
                ? "border border-zinc-900 bg-zinc-900 text-white"
                : "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-900"
            }`}
          >
            All
          </button>
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedGroup === group.id
                  ? "border border-zinc-900 bg-[#d8fa7f] text-zinc-950"
                  : "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-900"
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
        {visibleGroups.map((group) => (
          <div key={group.id} className="border-t border-zinc-900/12 pt-5">
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="font-serif-editorial text-xl font-bold text-zinc-950">
                {group.title}
              </h3>
              <span className="font-mono-code text-[11px] text-zinc-400">
                {group.items.length} tools
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-mono-code text-xs text-zinc-800 transition-colors hover:border-zinc-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
