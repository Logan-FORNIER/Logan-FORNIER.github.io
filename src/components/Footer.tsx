import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[#24242B] bg-[#0B0B0D]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-[1px] bg-[#E11D48]" aria-hidden="true" />
            <span className="font-display text-[15px] font-medium text-[#F3F4F6]">
              {profile.name}
            </span>
            <span className="font-mono text-[12px] text-[#7B8291]">
              ({profile.alias})
            </span>
          </div>
          <p className="text-[13px] text-[#9CA3AF]">
            {profile.role}, {profile.school}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#9CA3AF]">
          <Link
            href="/#parcours"
            className="transition-colors duration-150 hover:text-[#F3F4F6]"
          >
            Parcours
          </Link>
          <Link
            href="/#competences"
            className="transition-colors duration-150 hover:text-[#F3F4F6]"
          >
            Compétences
          </Link>
          <Link
            href="/#projets"
            className="transition-colors duration-150 hover:text-[#F3F4F6]"
          >
            Projets
          </Link>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[#F3F4F6] transition-colors duration-150 hover:text-[#E11D48]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
