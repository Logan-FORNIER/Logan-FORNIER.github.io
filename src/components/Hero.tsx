"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroWorkbench, type WorkbenchTab } from "@/components/HeroWorkbench";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("terminal");

  return (
    <section
      aria-label="Présentation"
      className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:px-8 lg:pt-20 lg:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: direct identity, domain switches, primary & secondary actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE_OUT }}
          className="space-y-7 lg:col-span-5"
        >
          <div className="space-y-3">
            <h1 className="font-display text-[40px] leading-[1.04] font-medium tracking-[-0.03em] text-[#F3F4F6] sm:text-[52px] lg:text-[58px]">
              {profile.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#9CA3AF]">
              <span className="font-mono text-[#F3F4F6]">{profile.alias}</span>
              <span className="text-[#34343F]" aria-hidden="true">
                /
              </span>
              <span>{profile.school}</span>
              <span className="text-[#34343F]" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#7B8291]" strokeWidth={1.5} />
                {profile.location}
              </span>
            </div>
          </div>

          <p className="max-w-[46ch] text-[16px] leading-[1.65] text-[#9CA3AF]">
            {profile.heroSummary}
          </p>

          {/* Functional domain switcher coupled to the right-side workbench */}
          <div className="divide-y divide-[#24242B] border-y border-[#24242B]">
            {profile.domains.map((domain) => {
              const isSelected = activeTab === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveTab(domain.id)}
                  className="group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors duration-150 hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-[1px] transition-colors ${
                        isSelected
                          ? "bg-[#E11D48]"
                          : "bg-[#24242B] group-hover:bg-[#525263]"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-[14px] font-medium transition-colors ${
                        isSelected ? "text-[#F3F4F6]" : "text-[#D1D5DB]"
                      }`}
                    >
                      {domain.label}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-[#7B8291] transition-colors group-hover:text-[#9CA3AF]">
                    {domain.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* One primary action, one secondary action */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projets"
              className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#E11D48] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#BE123C] active:scale-[0.98]"
            >
              <span>Explorer les projets</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#24242B] bg-[#141418] px-5 text-[14px] font-medium text-[#F3F4F6] transition-colors duration-150 hover:border-[#34343F] hover:bg-[#1B1B21] active:scale-[0.98]"
            >
              <span>GitHub</span>
              <span className="font-mono text-[13px] text-[#9CA3AF]">
                {profile.githubUsername}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
            </a>
          </div>
        </motion.div>

        {/* Right column: interactive console & live BMP LSB / Game Dev / Web inspector */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
          className="lg:col-span-7"
        >
          <HeroWorkbench activeTab={activeTab} onTabChange={setActiveTab} />
        </motion.div>
      </div>
    </section>
  );
}
