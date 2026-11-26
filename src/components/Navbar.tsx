"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Terminal, X } from "lucide-react";
import { profile } from "@/data/profile";

const NAV_ITEMS = [
  { label: "Parcours", href: "/#parcours" },
  { label: "Compétences", href: "/#competences" },
  { label: "Projets", href: "/#projets" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#24242B] bg-[#0B0B0D]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-[6px] py-1 text-[#F3F4F6] transition-colors hover:text-white"
          aria-label="Accueil — Logan Fornier (EL_IKO)"
        >
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] border border-[#24242B] bg-[#141418] transition-colors group-hover:border-[#E11D48]"
            aria-hidden="true"
          >
            <span className="h-2 w-2 rounded-[1px] bg-[#E11D48]" />
          </span>
          <span className="font-display text-[16px] font-medium tracking-[-0.02em]">
            {profile.name}
          </span>
          <span className="hidden font-mono text-[12px] text-[#7B8291] sm:inline">
            / {profile.alias}
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[8px] px-3.5 py-2 text-[14px] font-medium text-[#9CA3AF] transition-colors duration-150 hover:bg-[#141418] hover:text-[#F3F4F6]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[#24242B] bg-[#141418] px-3.5 text-[13px] font-medium text-[#F3F4F6] transition-colors duration-150 hover:border-[#34343F] hover:bg-[#1B1B21]"
          >
            <Terminal className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
            <span className="font-mono">{profile.githubUsername}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7B8291]" strokeWidth={1.5} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#24242B] bg-[#141418] text-[#F3F4F6] transition-colors hover:bg-[#1B1B21] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-[#24242B] bg-[#0B0B0D] px-6 py-4 md:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-10 items-center rounded-[8px] px-3 text-[15px] font-medium text-[#D1D5DB] transition-colors hover:bg-[#141418] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-between rounded-[8px] border border-[#24242B] bg-[#141418] px-3 font-mono text-[13px] text-[#F3F4F6]"
            >
              <span>github.com/{profile.githubUsername}</span>
              <ArrowUpRight className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
