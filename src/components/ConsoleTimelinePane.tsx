"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  profile,
  TIMELINE_FILTERS,
} from "@/data/profile";
import { getProjectBySlug } from "@/data/projects";

type FilterOption = (typeof TIMELINE_FILTERS)[number];

export function ConsoleTimelinePane() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("Tout");
  const [selectedId, setSelectedId] = useState<string>(
    profile.timeline[0]?.id ?? ""
  );

  const filtered = useMemo(() => {
    if (activeFilter === "Tout") return profile.timeline;
    return profile.timeline.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeEntry = useMemo(() => {
    return filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null;
  }, [filtered, selectedId]);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      Tout: profile.timeline.length,
      Formation: 0,
      "Infra & VMs": 0,
      "C++ & Systèmes": 0,
      "Game Dev": 0,
      Esport: 0,
    };
    for (const item of profile.timeline) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const linkedProjects = useMemo(() => {
    if (!activeEntry?.relatedProjectSlugs) return [];
    return activeEntry.relatedProjectSlugs
      .map((slug) => getProjectBySlug(slug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [activeEntry]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#0B0B0D] px-4 py-5 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        {/* Console command header & filter flags */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#24242B] pb-4 lg:flex-row lg:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-[12px] text-[#7B8291]">
              <span className="text-[#E11D48]">C:\Users\EL_IKO&gt;</span>{" "}
              type parcours.log --filter=&quot;{activeFilter}&quot;
            </p>
            <h1 className="font-display text-[24px] font-medium tracking-[-0.02em] text-[#F3F4F6] sm:text-[28px]">
              À propos et parcours
            </h1>
            <p className="max-w-[66ch] text-[14px] leading-[1.6] text-[#9CA3AF]">
              {profile.aboutSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TIMELINE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveFilter(filter);
                    const nextList =
                      filter === "Tout"
                        ? profile.timeline
                        : profile.timeline.filter((e) => e.category === filter);
                    if (
                      nextList[0] &&
                      !nextList.some((e) => e.id === selectedId)
                    ) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`inline-flex h-8 items-center gap-2 rounded-[6px] border px-2.5 font-mono text-[12px] transition-colors ${
                    isSelected
                      ? "border-[#E11D48] bg-[#E11D48] text-white"
                      : "border-[#24242B] bg-[#141418] text-[#9CA3AF] hover:border-[#34343F] hover:text-[#F3F4F6]"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`tabular-nums ${
                      isSelected ? "text-white/80" : "text-[#7B8291]"
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-detail console log grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ul
            aria-label="Entrées chronologiques"
            className="space-y-1.5 lg:col-span-5"
          >
            {filtered.map((entry) => {
              const isSelected = activeEntry?.id === entry.id;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(entry.id)}
                    className={`flex w-full flex-col gap-1 rounded-[8px] border px-3.5 py-3 text-left transition-colors ${
                      isSelected
                        ? "border-[#34343F] bg-[#141418]"
                        : "border-[#24242B] bg-[#0B0B0D] hover:border-[#34343F] hover:bg-[#141418]/60"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                      <span className="inline-flex items-center gap-2 text-[#9CA3AF]">
                        <span
                          className={`h-1.5 w-1.5 rounded-[1px] ${
                            isSelected ? "bg-[#E11D48]" : "bg-[#34343F]"
                          }`}
                          aria-hidden="true"
                        />
                        {entry.period}
                      </span>
                      <span className="text-[#7B8291]">{entry.category}</span>
                    </div>
                    <span className="pl-3.5 font-display text-[14px] font-medium text-[#F3F4F6]">
                      {entry.title}
                    </span>
                    <span className="pl-3.5 font-mono text-[11px] text-[#7B8291]">
                      {entry.context}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="rounded-[10px] border border-[#24242B] bg-[#141418] p-5 lg:col-span-7">
            {activeEntry ? (
              <div className="space-y-5">
                <div className="space-y-1.5 border-b border-[#24242B] pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] tabular-nums">
                    <span className="text-[#9CA3AF]">{activeEntry.period}</span>
                    <span className="rounded-[4px] border border-[#24242B] bg-[#0B0B0D] px-2 py-0.5 text-[#D1D5DB]">
                      {activeEntry.category}
                    </span>
                  </div>
                  <h2 className="font-display text-[20px] font-medium text-[#F3F4F6]">
                    {activeEntry.title}
                  </h2>
                  <p className="text-[13px] text-[#9CA3AF]">
                    {activeEntry.context}
                  </p>
                </div>

                <p className="text-[14px] leading-[1.65] text-[#D1D5DB]">
                  {activeEntry.summary}
                </p>

                <ul className="space-y-2">
                  {activeEntry.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-[#9CA3AF]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#E11D48]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {activeEntry.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[5px] border border-[#24242B] bg-[#0B0B0D] px-2 py-0.5 font-mono text-[12px] text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {linkedProjects.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2 border-t border-[#24242B] pt-4">
                    <span className="font-mono text-[12px] text-[#7B8291]">
                      Projets liés :
                    </span>
                    {linkedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/projets/${project.slug}`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[#24242B] bg-[#0B0B0D] px-3 font-mono text-[12px] text-[#F3F4F6] transition-colors hover:border-[#E11D48] hover:text-white"
                      >
                        <span>{project.shortTitle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.5} />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* Compact console skill matrix */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#24242B] pt-5 md:grid-cols-3">
          {profile.skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-[10px] border border-[#24242B] bg-[#141418] p-4"
            >
              <h3 className="border-b border-[#24242B] pb-2 font-mono text-[13px] font-medium text-[#F3F4F6]">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-[1px] ${
                          item.primary ? "bg-[#E11D48]" : "bg-[#34343F]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[12px] text-[#F3F4F6]">
                        {item.name}
                      </span>
                    </div>
                    <p className="pl-3.5 text-[12px] leading-[1.45] text-[#9CA3AF]">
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
  );
}
