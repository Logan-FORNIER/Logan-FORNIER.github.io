"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Terminal } from "lucide-react";
import {
  projects,
  PROJECT_CATEGORIES,
  type ProjectFilterCategory,
} from "@/data/projects";

interface ConsoleProjectsPaneProps {
  onInspectInShell: (slug: string) => void;
}

export function ConsoleProjectsPane({
  onInspectInShell,
}: ConsoleProjectsPaneProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>("Tous");

  const filtered = useMemo(() => {
    if (activeCategory === "Tous") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<ProjectFilterCategory, number> = {
      Tous: projects.length,
      "C++ & Systèmes": 0,
      "Game Dev": 0,
    };
    for (const project of projects) {
      map[project.category] += 1;
    }
    return map;
  }, []);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#0B0B0D] px-4 py-5 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#24242B] pb-4 lg:flex-row lg:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-[12px] text-[#7B8291]">
              <span className="text-[#E11D48]">C:\Users\EL_IKO\Projets&gt;</span>{" "}
              dir /category=&quot;{activeCategory}&quot;
            </p>
            <h1 className="font-display text-[24px] font-medium tracking-[-0.02em] text-[#F3F4F6] sm:text-[28px]">
              Répertoire des projets
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les projets"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex h-8 items-center gap-2 rounded-[6px] border px-3 font-mono text-[12px] transition-colors ${
                    isSelected
                      ? "border-[#E11D48] bg-[#E11D48] text-white"
                      : "border-[#24242B] bg-[#141418] text-[#9CA3AF] hover:border-[#34343F] hover:text-[#F3F4F6]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-nums ${
                      isSelected ? "text-white/80" : "text-[#7B8291]"
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-[10px] border border-[#24242B] bg-[#141418] p-5 transition-colors hover:border-[#34343F]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                  <span className="inline-flex items-center gap-2 text-[#D1D5DB]">
                    <span
                      className={`h-1.5 w-1.5 rounded-[1px] ${
                        project.featured ? "bg-[#E11D48]" : "bg-[#525263]"
                      }`}
                      aria-hidden="true"
                    />
                    {project.category}
                  </span>
                  <span className="text-[#7B8291]">
                    {project.year} / {project.primaryTech}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-[18px] font-medium text-[#F3F4F6]">
                    <Link
                      href={`/projets/${project.slug}`}
                      className="transition-colors hover:text-white"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-0.5 font-mono text-[11px] text-[#7B8291]">
                    /{project.slug}
                  </p>
                </div>

                <p className="text-[13px] leading-[1.6] text-[#9CA3AF]">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[5px] border border-[#24242B] bg-[#0B0B0D] px-2 py-0.5 font-mono text-[11px] text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#24242B] pt-3.5">
                <div className="flex items-center gap-3">
                  <Link
                    href={`/projets/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#F3F4F6] transition-colors hover:text-[#E11D48]"
                  >
                    <span>Étude complète</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => onInspectInShell(project.slug)}
                    className="inline-flex items-center gap-1 font-mono text-[12px] text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                  >
                    <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>cat</span>
                  </button>
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[12px] text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  <span>{project.externalLabel ?? "GitHub"}</span>
                  <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
