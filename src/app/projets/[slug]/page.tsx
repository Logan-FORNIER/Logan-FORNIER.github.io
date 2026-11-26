import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Terminal,
} from "lucide-react";
import {
  projects,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import { profile } from "@/data/profile";
import { CodeBlock } from "@/components/CodeBlock";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Fichier introuvable — C:\\Users\\EL_IKO",
    };
  }

  return {
    title: `${project.shortTitle} — C:\\Users\\EL_IKO\\Projets`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <div className="flex min-h-dvh flex-col bg-[#0B0B0D] text-[#F3F4F6]">
      {/* Cohesive Windows Console top bar */}
      <header className="sticky top-0 z-40 flex h-11 items-center justify-between border-b border-[#24242B] bg-[#141418] px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3 font-mono text-[12px]">
          <Link
            href="/"
            className="inline-flex h-7 items-center gap-1.5 rounded-[5px] border border-[#24242B] bg-[#0B0B0D] px-2.5 text-[#F3F4F6] transition-colors hover:border-[#E11D48] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Console</span>
          </Link>
          <span className="hidden items-center gap-2 truncate text-[#9CA3AF] sm:inline-flex">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" strokeWidth={1.5} />
            <span className="truncate">
              C:\Users\EL_IKO\Projets\{project.slug}.md
            </span>
          </span>
        </div>

        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
        >
          <span>{profile.githubUsername}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </header>

      <article className="mx-auto w-full max-w-5xl flex-1 px-6 pt-10 pb-20 sm:px-8">
        {/* Header block */}
        <header className="flex flex-col justify-between gap-6 border-b border-[#24242B] pb-8 lg:flex-row lg:items-end">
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

            <h1 className="max-w-[22ch] font-display text-[32px] leading-[1.08] font-medium tracking-[-0.03em] text-[#F3F4F6] sm:text-[42px]">
              {project.title}
            </h1>

            <p className="max-w-[62ch] text-[15px] leading-[1.65] text-[#9CA3AF]">
              {project.summary}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#E11D48] px-4 font-mono text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#BE123C] active:scale-[0.98]"
            >
              <span>Voir sur {project.externalLabel ?? "GitHub"}</span>
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </header>

        {/* Technical specification strip */}
        <section
          aria-label="Spécifications techniques"
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {project.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-[10px] border border-[#24242B] bg-[#141418] p-4"
            >
              <span className="block font-mono text-[12px] text-[#7B8291]">
                {spec.label}
              </span>
              <span className="mt-1.5 block font-mono text-[14px] font-medium text-[#F3F4F6] tabular-nums">
                {spec.value}
              </span>
            </div>
          ))}
        </section>

        {/* Main technical write-up + Sidebar */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section className="space-y-3">
              <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F3F4F6]">
                Problématique technique
              </h2>
              <p className="max-w-[66ch] text-[15px] leading-[1.7] text-[#9CA3AF]">
                {project.problem}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F3F4F6]">
                Architecture et solution
              </h2>
              <p className="max-w-[66ch] text-[15px] leading-[1.7] text-[#9CA3AF]">
                {project.solution}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F3F4F6]">
                Points d&apos;implémentation
              </h2>
              <ul className="space-y-3">
                {project.technicalHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-[10px] border border-[#24242B] bg-[#141418] p-4 text-[14px] leading-[1.65] text-[#D1D5DB]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#E11D48]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.codeSample ? (
              <section className="space-y-4">
                <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#F3F4F6]">
                  Extrait représentatif
                </h2>
                <CodeBlock
                  filename={project.codeSample.filename}
                  language={project.codeSample.language}
                  caption={project.codeSample.caption}
                  code={project.codeSample.code}
                />
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[12px] border border-[#24242B] bg-[#141418] p-6">
              <h3 className="font-display text-[16px] font-medium text-[#F3F4F6]">
                Stack et environnement
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[6px] border border-[#24242B] bg-[#0B0B0D] px-2.5 py-1 font-mono text-[12px] text-[#D1D5DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-[#24242B] pt-5 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#7B8291]">Contexte</span>
                  <span className="text-right text-[#D1D5DB]">
                    {project.context}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#7B8291]">Technologie clé</span>
                  <span className="font-mono text-[#F3F4F6]">
                    {project.primaryTech}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#7B8291]">Statut</span>
                  <span className="font-mono text-[#D1D5DB]">
                    {project.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#24242B] bg-[#141418] p-6">
              <h3 className="font-display text-[16px] font-medium text-[#F3F4F6]">
                Autres projets
              </h3>
              <ul className="mt-4 divide-y divide-[#24242B]">
                {projects
                  .filter((item) => item.slug !== project.slug)
                  .slice(0, 4)
                  .map((other) => (
                    <li key={other.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        href={`/projets/${other.slug}`}
                        className="group flex items-center justify-between gap-2 text-[14px] text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                      >
                        <span>{other.shortTitle}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#7B8291] transition-colors group-hover:text-[#E11D48]"
                          strokeWidth={1.5}
                        />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Previous / Next project navigation */}
        <nav
          aria-label="Navigation entre projets"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[#24242B] pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projets/${previous.slug}`}
              className="group flex flex-col gap-1 rounded-[10px] border border-[#24242B] bg-[#141418] p-4 transition-colors duration-150 hover:border-[#34343F]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#7B8291]">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                Projet précédent
              </span>
              <span className="font-display text-[16px] font-medium text-[#F3F4F6] group-hover:text-white">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projets/${next.slug}`}
              className="group flex flex-col items-end gap-1 rounded-[10px] border border-[#24242B] bg-[#141418] p-4 text-right transition-colors duration-150 hover:border-[#34343F]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#7B8291]">
                Projet suivant
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
              <span className="font-display text-[16px] font-medium text-[#F3F4F6] group-hover:text-white">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </article>
    </div>
  );
}
