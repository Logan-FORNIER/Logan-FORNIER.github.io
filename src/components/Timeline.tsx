"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Calendar, Layers } from "lucide-react";
import {
  profile,
  TIMELINE_FILTERS,
  type TimelineEntry,
} from "@/data/profile";
import { getProjectBySlug } from "@/data/projects";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type FilterOption = (typeof TIMELINE_FILTERS)[number];

function MilestoneDetail({ entry }: { entry: TimelineEntry }) {
  const linkedProjects = (entry.relatedProjectSlugs ?? [])
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-[#24242B] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[#9CA3AF] tabular-nums">
            <Calendar className="h-3.5 w-3.5 text-[#7B8291]" strokeWidth={1.5} />
            {entry.period}
          </span>
          <span className="rounded-[5px] border border-[#24242B] bg-[#1B1B21] px-2 py-0.5 font-mono text-[#D1D5DB]">
            {entry.category}
          </span>
        </div>

        <h3 className="font-display text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-[#F3F4F6]">
          {entry.title}
        </h3>

        <p className="text-[14px] text-[#9CA3AF]">{entry.context}</p>
      </div>

      <p className="max-w-[60ch] text-[15px] leading-[1.65] text-[#D1D5DB]">
        {entry.summary}
      </p>

      <div className="space-y-2.5">
        <p className="text-[13px] font-medium text-[#F3F4F6]">
          Réalisations et points techniques
        </p>
        <ul className="space-y-2.5">
          {entry.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#9CA3AF]"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#E11D48]"
                aria-hidden="true"
              />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {entry.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-[6px] border border-[#24242B] bg-[#0B0B0D] px-2.5 py-1 font-mono text-[12px] text-[#D1D5DB]"
          >
            {tech}
          </span>
        ))}
      </div>

      {linkedProjects.length > 0 ? (
        <div className="space-y-2 border-t border-[#24242B] pt-5">
          <p className="text-[13px] font-medium text-[#9CA3AF]">
            Projets associés
          </p>
          <div className="flex flex-wrap gap-2.5">
            {linkedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projets/${project.slug}`}
                className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[#24242B] bg-[#0B0B0D] px-3.5 text-[13px] font-medium text-[#F3F4F6] transition-colors duration-150 hover:border-[#E11D48] hover:text-white"
              >
                <span>{project.shortTitle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Timeline() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("Tout");
  const [selectedId, setSelectedId] = useState<string>(
    profile.timeline[0]?.id ?? ""
  );

  const filteredEntries = useMemo(() => {
    if (activeFilter === "Tout") return profile.timeline;
    return profile.timeline.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeEntry = useMemo(() => {
    const match = filteredEntries.find((item) => item.id === selectedId);
    return match ?? filteredEntries[0] ?? null;
  }, [filteredEntries, selectedId]);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      Tout: profile.timeline.length,
      Formation: 0,
      "Infra & VMs": 0,
      "C++ & Systèmes": 0,
      "Game Dev": 0,
      Esport: 0,
    };
    for (const entry of profile.timeline) {
      map[entry.category] += 1;
    }
    return map;
  }, []);

  function handleFilterChange(nextFilter: FilterOption) {
    setActiveFilter(nextFilter);
    const nextList =
      nextFilter === "Tout"
        ? profile.timeline
        : profile.timeline.filter((item) => item.category === nextFilter);
    if (nextList[0] && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  }

  return (
    <section
      id="parcours"
      aria-labelledby="parcours-heading"
      className="border-t border-[#24242B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section header: no kicker/eyebrow above the heading */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <h2
              id="parcours-heading"
              className="font-display text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-[#F3F4F6] sm:text-[36px]"
            >
              À propos et parcours
            </h2>
            <p className="max-w-[64ch] text-[15px] leading-[1.65] text-[#9CA3AF]">
              {profile.aboutSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            {TIMELINE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  aria-pressed={isSelected}
                  className={`inline-flex h-9 items-center gap-2 rounded-[8px] border px-3 text-[13px] font-medium transition-colors duration-150 ${
                    isSelected
                      ? "border-[#34343F] bg-[#1B1B21] text-[#F3F4F6]"
                      : "border-[#24242B] bg-[#141418] text-[#9CA3AF] hover:border-[#34343F] hover:text-[#F3F4F6]"
                  }`}
                >
                  {isSelected ? (
                    <span
                      className="h-1.5 w-1.5 rounded-[1px] bg-[#E11D48]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{filter}</span>
                  <span className="font-mono text-[11px] text-[#7B8291] tabular-nums">
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Master-Detail Chronology */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <ul
            aria-label="Jalons du parcours"
            className="space-y-2 lg:col-span-5"
          >
            {filteredEntries.map((entry) => {
              const isSelected = activeEntry?.id === entry.id;
              return (
                <li key={entry.id} className="space-y-2">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(entry.id)}
                    className={`group flex w-full flex-col gap-1.5 rounded-[10px] border p-4 text-left transition-colors duration-150 ${
                      isSelected
                        ? "border-[#34343F] bg-[#141418]"
                        : "border-[#24242B] bg-[#0B0B0D] hover:border-[#34343F] hover:bg-[#141418]/60"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-[1px] transition-colors ${
                            isSelected
                              ? "bg-[#E11D48]"
                              : "bg-[#24242B] group-hover:bg-[#525263]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[12px] text-[#9CA3AF] tabular-nums">
                          {entry.period}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#7B8291]">
                        {entry.category}
                      </span>
                    </div>

                    <span className="pl-[18px] font-display text-[15px] leading-[1.35] font-medium text-[#F3F4F6]">
                      {entry.title}
                    </span>

                    <span className="pl-[18px] text-[13px] text-[#7B8291]">
                      {entry.context}
                    </span>
                  </button>

                  {/* Inline detail on mobile/tablet so the visitor never loses reading context */}
                  {isSelected ? (
                    <div className="rounded-[12px] border border-[#24242B] bg-[#141418] p-5 lg:hidden">
                      <MilestoneDetail entry={entry} />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          {/* Sticky detail inspector on desktop */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <div className="rounded-[14px] border border-[#24242B] bg-[#141418] p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {activeEntry ? (
                  <motion.div
                    key={activeEntry.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  >
                    <MilestoneDetail entry={activeEntry} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Technical Skills Matrix */}
        <div
          id="competences"
          className="mt-20 border-t border-[#24242B] pt-16"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <h3 className="font-display text-[24px] leading-[1.15] font-medium tracking-[-0.02em] text-[#F3F4F6]">
                Socle technique
              </h3>
              <p className="text-[14px] text-[#9CA3AF]">
                Langages, moteurs et outils pratiqués sur des projets concrets
              </p>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[#7B8291]">
              <Layers className="h-4 w-4 text-[#7B8291]" strokeWidth={1.5} />
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E11D48]" aria-hidden="true" />
                Axes principaux
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {profile.skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-[12px] border border-[#24242B] bg-[#141418] p-6"
              >
                <h4 className="border-b border-[#24242B] pb-3 font-display text-[16px] font-medium text-[#F3F4F6]">
                  {group.title}
                </h4>
                <ul className="mt-4 space-y-3.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-[1px] ${
                            item.primary ? "bg-[#E11D48]" : "bg-[#34343F]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[13px] font-medium text-[#F3F4F6]">
                          {item.name}
                        </span>
                      </div>
                      <p className="pl-3.5 text-[13px] leading-[1.5] text-[#9CA3AF]">
                        {item.context}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
