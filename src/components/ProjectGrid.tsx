"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import {
  projects,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectFilterCategory,
} from "@/data/projects";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="group grid grid-cols-1 overflow-hidden rounded-[14px] border border-[#24242B] bg-[#141418] transition-colors duration-150 hover:border-[#34343F] md:col-span-2 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] tabular-nums">
            <span className="inline-flex items-center gap-2 text-[#F3F4F6]">
              <span className="h-2 w-2 rounded-[1px] bg-[#E11D48]" aria-hidden="true" />
              {project.category}
            </span>
            <span className="text-[#34343F]" aria-hidden="true">
              /
            </span>
            <span className="text-[#9CA3AF]">{project.year}</span>
            <span className="text-[#34343F]" aria-hidden="true">
              /
            </span>
            <span className="text-[#7B8291]">{project.status}</span>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-[24px] leading-[1.15] font-medium tracking-[-0.02em] text-[#F3F4F6] sm:text-[28px]">
              <Link
                href={`/projets/${project.slug}`}
                className="transition-colors hover:text-white"
              >
                {project.title}
              </Link>
            </h3>
            <p className="text-[13px] text-[#7B8291]">{project.context}</p>
          </div>

          <p className="max-w-[58ch] text-[15px] leading-[1.65] text-[#9CA3AF]">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[6px] border border-[#24242B] bg-[#1B1B21] px-2.5 py-1 font-mono text-[12px] text-[#D1D5DB]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-[#24242B] pt-5">
          <Link
            href={`/projets/${project.slug}`}
            className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#F3F4F6] px-4 text-[13px] font-medium text-[#0B0B0D] transition-colors duration-150 hover:bg-white active:scale-[0.98]"
          >
            <span>Lire l&apos;étude technique</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#24242B] bg-[#0B0B0D] px-4 text-[13px] font-medium text-[#D1D5DB] transition-colors duration-150 hover:border-[#34343F] hover:text-white"
          >
            <span>Dépôt GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#7B8291]" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      {/* Right technical spec dossier panel */}
      <div className="flex flex-col justify-between gap-6 border-t border-[#24242B] bg-[#101014] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-mono text-[#9CA3AF]">Spécifications clés</span>
            {project.codeSample ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[#7B8291]">
                <Code2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                {project.codeSample.filename}
              </span>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-3"
              >
                <span className="block font-mono text-[11px] text-[#7B8291]">
                  {spec.label}
                </span>
                <span className="mt-1 block font-mono text-[13px] text-[#F3F4F6] tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2 rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-3.5">
          <span className="block font-mono text-[11px] text-[#7B8291]">
            Approche retenue
          </span>
          <p className="text-[13px] leading-[1.6] text-[#9CA3AF]">
            {project.solution}
          </p>
        </div>
      </div>
    </article>
  );
}

function StandardProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col justify-between rounded-[12px] border border-[#24242B] bg-[#141418] p-6 transition-colors duration-150 hover:border-[#34343F] hover:bg-[#16161B]">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[12px] tabular-nums">
          <span className="text-[#9CA3AF]">{project.category}</span>
          <div className="flex items-center gap-2 text-[#7B8291]">
            <span>{project.year}</span>
            <span className="text-[#34343F]" aria-hidden="true">
              /
            </span>
            <span className="text-[#D1D5DB]">{project.primaryTech}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-[20px] leading-[1.2] font-medium tracking-[-0.015em] text-[#F3F4F6]">
            <Link
              href={`/projets/${project.slug}`}
              className="transition-colors group-hover:text-white"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-[13px] text-[#7B8291]">{project.context}</p>
        </div>

        <p className="text-[14px] leading-[1.65] text-[#9CA3AF]">
          {project.summary}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          {project.specs.slice(0, 2).map((spec) => (
            <div
              key={spec.label}
              className="rounded-[8px] border border-[#24242B] bg-[#0B0B0D] px-3 py-2"
            >
              <span className="block font-mono text-[11px] text-[#7B8291]">
                {spec.label}
              </span>
              <span className="block font-mono text-[12px] text-[#D1D5DB] tabular-nums">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-[6px] border border-[#24242B] bg-[#1B1B21] px-2.5 py-0.5 font-mono text-[12px] text-[#D1D5DB]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#24242B] pt-4">
        <Link
          href={`/projets/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F3F4F6] transition-colors duration-150 hover:text-[#E11D48]"
        >
          <span>Étude technique</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#9CA3AF] transition-colors duration-150 hover:text-[#F3F4F6]"
        >
          <span>{project.externalLabel ?? "GitHub"}</span>
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </article>
  );
}

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>("Tous");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Tous") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<ProjectFilterCategory, number> = {
      Tous: projects.length,
      "C++ & Systèmes": 0,
      "Game Dev": 0,
    };
    for (const p of projects) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  return (
    <section
      id="projets"
      aria-labelledby="projets-heading"
      className="border-t border-[#24242B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <h2
              id="projets-heading"
              className="font-display text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-[#F3F4F6] sm:text-[36px]"
            >
              Projets techniques
            </h2>
            <p className="max-w-[56ch] text-[15px] leading-[1.6] text-[#9CA3AF]">
              Sélection de développements C++, moteurs temps réel et outils web. Chaque fiche détaille la structure technique et un extrait d&apos;implémentation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les projets par catégorie"
            className="flex flex-wrap gap-2"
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
                  className={`inline-flex h-9 items-center gap-2 rounded-[8px] border px-3.5 text-[13px] font-medium transition-colors duration-150 ${
                    isSelected
                      ? "border-[#E11D48] bg-[#E11D48] text-white"
                      : "border-[#24242B] bg-[#141418] text-[#9CA3AF] hover:border-[#34343F] hover:text-[#F3F4F6]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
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

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => {
                const showAsFeatured =
                  activeCategory === "Tous" && project.featured && index === 0;
                return showAsFeatured ? (
                  <FeaturedProjectCard key={project.slug} project={project} />
                ) : (
                  <StandardProjectCard key={project.slug} project={project} />
                );
              })
            ) : (
              <div className="col-span-full rounded-[12px] border border-[#24242B] bg-[#141418] p-8 text-center">
                <p className="text-[15px] text-[#9CA3AF]">
                  Aucun projet enregistré dans cette catégorie pour le moment.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory("Tous")}
                  className="mt-4 inline-flex h-9 items-center rounded-[8px] border border-[#24242B] bg-[#1B1B21] px-4 text-[13px] font-medium text-[#F3F4F6] hover:border-[#34343F]"
                >
                  Afficher tous les projets
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
