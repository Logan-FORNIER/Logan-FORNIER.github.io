"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Binary,
  CornerDownLeft,
  Gamepad2,
  Globe,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export type WorkbenchTab = "terminal" | "cpp" | "gamedev" | "web";

interface TerminalLine {
  id: string;
  kind: "command" | "output" | "accent" | "error";
  text: string;
  href?: string;
}

interface HeroWorkbenchProps {
  activeTab: WorkbenchTab;
  onTabChange: (tab: WorkbenchTab) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const TABS: {
  id: WorkbenchTab;
  label: string;
  icon: typeof Terminal;
}[] = [
  { id: "terminal", label: "Terminal", icon: Terminal },
  { id: "cpp", label: "LSB BMP", icon: Binary },
  { id: "gamedev", label: "Game Dev", icon: Gamepad2 },
  { id: "web", label: "Web", icon: Globe },
];

const QUICK_COMMANDS = ["help", "projets", "parcours", "stack", "clear"] as const;

const SAMPLE_PIXEL_BYTES = [0xa4, 0x3c, 0x7e, 0x19, 0xd2, 0x58, 0x8f, 0x41] as const;

const INITIAL_HISTORY: TerminalLine[] = [
  { id: "init-1", kind: "command", text: "whoami" },
  {
    id: "init-2",
    kind: "output",
    text: `${profile.name} (${profile.alias}) — ${profile.location}`,
  },
  {
    id: "init-3",
    kind: "output",
    text: `${profile.role}, ${profile.school}`,
  },
  { id: "init-4", kind: "command", text: "stack --core" },
  {
    id: "init-5",
    kind: "accent",
    text: "C++20/23 (BMP, Morpion N×N, D++) | Roblox Studio (Luau)",
  },
];

function formatHex(byte: number): string {
  return `0x${byte.toString(16).toUpperCase().padStart(2, "0")}`;
}

function formatBin(byte: number): string {
  return byte.toString(2).padStart(8, "0");
}

export function HeroWorkbench({
  activeTab,
  onTabChange,
}: HeroWorkbenchProps) {
  const router = useRouter();
  const [history, setHistory] = useState<TerminalLine[]>(INITIAL_HISTORY);
  const [commandInput, setCommandInput] = useState("");
  const [lsbMessage, setLsbMessage] = useState("IKO");
  const outputRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(10);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  function nextId(prefix: string): string {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  }

  function runCommand(rawInput: string) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    const parts = normalized.split(/\s+/);
    const cmd = parts[0] ?? "";
    const arg = parts[1] ?? "";

    if (cmd === "clear") {
      setHistory([
        {
          id: nextId("clear"),
          kind: "output",
          text: "Console réinitialisée. Tape 'help' pour voir les commandes disponibles.",
        },
      ]);
      setCommandInput("");
      return;
    }

    const appended: TerminalLine[] = [
      { id: nextId("cmd"), kind: "command", text: trimmed },
    ];

    if (cmd === "help") {
      appended.push(
        { id: nextId("o"), kind: "output", text: "whoami          Identité et formation" },
        { id: nextId("o"), kind: "output", text: "stack           Technologies principales par domaine" },
        { id: nextId("o"), kind: "output", text: "projets         Liste des projets et leurs slugs" },
        { id: nextId("o"), kind: "output", text: "open <slug>     Ouvre la fiche technique d'un projet" },
        { id: nextId("o"), kind: "output", text: "parcours        Jalons chronologiques 2024-2026" },
        { id: nextId("o"), kind: "output", text: "github          Lien vers github.com/Logan-FORNIER" },
        { id: nextId("o"), kind: "output", text: "clear           Efface la sortie" }
      );
    } else if (cmd === "whoami") {
      appended.push(
        {
          id: nextId("o"),
          kind: "output",
          text: `${profile.name} (alias ${profile.alias}) — ${profile.location}`,
        },
        {
          id: nextId("o"),
          kind: "output",
          text: `Formation : ${profile.role} à ${profile.school} (Bac STI2D 2026)`,
        }
      );
    } else if (cmd === "stack") {
      for (const domain of profile.domains) {
        appended.push({
          id: nextId("o"),
          kind: "output",
          text: `${domain.shortLabel.padEnd(16, " ")} ${domain.stack.join(", ")}`,
        });
      }
    } else if (cmd === "projets" || cmd === "ls") {
      for (const project of projects) {
        appended.push({
          id: nextId("p"),
          kind: "accent",
          text: `${project.slug.padEnd(28, " ")} [${project.primaryTech}]`,
          href: `/projets/${project.slug}`,
        });
      }
      appended.push({
        id: nextId("hint"),
        kind: "output",
        text: "Clique sur un slug ci-dessus ou tape 'open steganographie-bmp'.",
      });
    } else if (cmd === "parcours") {
      for (const entry of profile.timeline.slice(0, 5)) {
        appended.push({
          id: nextId("t"),
          kind: "output",
          text: `${entry.period.padEnd(20, " ")} ${entry.title}`,
        });
      }
    } else if (cmd === "github") {
      appended.push({
        id: nextId("g"),
        kind: "accent",
        text: profile.githubUrl,
        href: profile.githubUrl,
      });
    } else if (cmd === "open") {
      const target = projects.find((p) => p.slug === arg);
      if (target) {
        appended.push({
          id: nextId("nav"),
          kind: "accent",
          text: `Ouverture de /projets/${target.slug}...`,
        });
        setHistory((prev) => [...prev, ...appended]);
        setCommandInput("");
        router.push(`/projets/${target.slug}`);
        return;
      }
      appended.push({
        id: nextId("err"),
        kind: "error",
        text: arg
          ? `Slug introuvable : '${arg}'. Tape 'projets' pour lister les slugs valides.`
          : "Usage : open <slug> (ex. open steganographie-bmp).",
      });
    } else {
      appended.push({
        id: nextId("err"),
        kind: "error",
        text: `Commande inconnue : '${cmd}'. Tape 'help' pour afficher l'aide.`,
      });
    }

    setHistory((prev) => [...prev.slice(-18), ...appended]);
    setCommandInput("");
  }

  // Live BMP LSB encoding preview for the first typed ASCII character
  const safeMessage = lsbMessage.length > 0 ? lsbMessage : "A";
  const firstChar = safeMessage[0] ?? "A";
  const charCode = firstChar.charCodeAt(0) & 0xff;
  const charBits = formatBin(charCode).split("");

  return (
    <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#24242B] bg-[#141418]">
      {/* Workbench header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#24242B] bg-[#101014] px-3 py-2.5 sm:px-4">
        <div
          role="tablist"
          aria-label="Inspecteur technique interactif"
          className="flex flex-wrap items-center gap-1"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`relative inline-flex h-8 items-center gap-2 rounded-[6px] px-2.5 text-[13px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#F3F4F6]"
                    : "text-[#9CA3AF] hover:bg-[#1B1B21]/60 hover:text-[#F3F4F6]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="workbench-tab-bg"
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="absolute inset-0 rounded-[6px] border border-[#34343F] bg-[#1B1B21]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-[1px] transition-colors ${
                      isActive ? "bg-[#E11D48]" : "bg-transparent"
                    }`}
                    aria-hidden="true"
                  />
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <span className="hidden font-mono text-[12px] text-[#7B8291] sm:inline">
          el_iko@gtech
        </span>
      </div>

      {/* Workbench body */}
      <div role="tabpanel" aria-label={`Vue ${activeTab}`} className="min-h-[372px] p-4 sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === "terminal" ? (
            <motion.div
              key="terminal"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="flex h-[340px] flex-col justify-between"
            >
              <div
                ref={outputRef}
                className="flex-1 space-y-1.5 overflow-y-auto pr-1 font-mono text-[13px] leading-[1.6]"
                aria-live="polite"
              >
                {history.map((line) => {
                  if (line.kind === "command") {
                    return (
                      <div key={line.id} className="flex items-start gap-2 pt-1 text-[#F3F4F6]">
                        <span className="select-none text-[#E11D48]">$</span>
                        <span>{line.text}</span>
                      </div>
                    );
                  }
                  if (line.href) {
                    const isExternal = line.href.startsWith("http");
                    return (
                      <div key={line.id} className="pl-4">
                        {isExternal ? (
                          <a
                            href={line.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#F3F4F6] underline decoration-[#34343F] underline-offset-4 transition-colors hover:text-[#E11D48] hover:decoration-[#E11D48]"
                          >
                            <span>{line.text}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </a>
                        ) : (
                          <Link
                            href={line.href}
                            className="inline-flex items-center gap-1.5 text-[#F3F4F6] underline decoration-[#34343F] underline-offset-4 transition-colors hover:text-[#E11D48] hover:decoration-[#E11D48]"
                          >
                            <span className="whitespace-pre">{line.text}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                          </Link>
                        )}
                      </div>
                    );
                  }
                  return (
                    <div
                      key={line.id}
                      className={`pl-4 whitespace-pre-wrap ${
                        line.kind === "error"
                          ? "text-[#FB7185]"
                          : line.kind === "accent"
                            ? "text-[#F3F4F6]"
                            : "text-[#9CA3AF]"
                      }`}
                    >
                      {line.text}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3 border-t border-[#24242B] pt-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(commandInput);
                  }}
                  className="flex items-center gap-2 rounded-[8px] border border-[#24242B] bg-[#0B0B0D] px-3 py-2 focus-within:border-[#E11D48]"
                >
                  <label htmlFor="terminal-cmd" className="sr-only">
                    Commande terminal
                  </label>
                  <span className="select-none font-mono text-[13px] text-[#E11D48]">
                    $
                  </span>
                  <input
                    id="terminal-cmd"
                    type="text"
                    value={commandInput}
                    onChange={(e) => setCommandInput(e.target.value)}
                    placeholder="Tape une commande (help, projets, parcours)"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent font-mono text-[13px] text-[#F3F4F6] placeholder:text-[#7B8291] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Exécuter la commande"
                    className="inline-flex h-6 shrink-0 items-center gap-1 rounded-[4px] border border-[#24242B] bg-[#141418] px-1.5 font-mono text-[11px] text-[#9CA3AF] transition-colors hover:border-[#34343F] hover:text-[#F3F4F6]"
                  >
                    <CornerDownLeft className="h-3 w-3" strokeWidth={1.5} />
                    <span>Enter</span>
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[12px] text-[#7B8291]">Commandes :</span>
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded-[5px] border border-[#24242B] bg-[#1B1B21] px-2 py-0.5 font-mono text-[12px] text-[#D1D5DB] transition-colors duration-150 hover:border-[#34343F] hover:text-white"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "cpp" ? (
            <motion.div
              key="cpp"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="flex min-h-[340px] flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display text-[15px] font-medium text-[#F3F4F6]">
                      Simulateur d&apos;encodage LSB (BMP 24 bits)
                    </p>
                    <p className="text-[13px] text-[#9CA3AF]">
                      Chaque bit du premier caractère remplace le bit de poids faible d&apos;un octet RGB
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="lsb-input"
                      className="font-mono text-[12px] text-[#9CA3AF]"
                    >
                      ASCII
                    </label>
                    <input
                      id="lsb-input"
                      type="text"
                      maxLength={8}
                      value={lsbMessage}
                      onChange={(e) => setLsbMessage(e.target.value)}
                      className="h-8 w-24 rounded-[6px] border border-[#24242B] bg-[#0B0B0D] px-2.5 font-mono text-[13px] text-[#F3F4F6] focus:border-[#E11D48] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-3 font-mono text-[12px] tabular-nums">
                  <div>
                    <span className="block text-[#7B8291]">Signature BMP</span>
                    <span className="text-[#F3F4F6]">0x42 0x4D (&apos;BM&apos;)</span>
                  </div>
                  <div>
                    <span className="block text-[#7B8291]">Offset pixels</span>
                    <span className="text-[#F3F4F6]">0x0036 (54 o)</span>
                  </div>
                  <div>
                    <span className="block text-[#7B8291]">Octet &apos;{firstChar}&apos;</span>
                    <span className="text-[#F3F4F6]">
                      {formatHex(charCode)} ({formatBin(charCode)})
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SAMPLE_PIXEL_BYTES.map((rawByte, idx) => {
                    const bit = Number(charBits[idx] ?? "0");
                    const encoded = (rawByte & 0xfe) | bit;
                    const changed = encoded !== rawByte;
                    const binStr = formatBin(encoded);
                    return (
                      <div
                        key={idx}
                        className="rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-2.5 font-mono tabular-nums"
                      >
                        <div className="flex items-center justify-between text-[11px] text-[#7B8291]">
                          <span>px[{idx}]</span>
                          <span>
                            {formatHex(rawByte)} → {formatHex(encoded)}
                          </span>
                        </div>
                        <div className="mt-1.5 text-[12px] tracking-[0.04em] text-[#9CA3AF]">
                          <span>{binStr.slice(0, 7)}</span>
                          <span
                            className={
                              changed
                                ? "rounded-[2px] bg-[#E11D48] px-1 text-white"
                                : "rounded-[2px] bg-[#1B1B21] px-1 text-[#F3F4F6]"
                            }
                          >
                            {binStr.slice(7)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#24242B] pt-3 text-[13px]">
                <span className="font-mono text-[12px] text-[#7B8291]">
                  {safeMessage.length} octet(s) → {safeMessage.length * 8} composantes RGB requises
                </span>
                <Link
                  href="/projets/steganographie-bmp"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F3F4F6] transition-colors hover:text-[#E11D48]"
                >
                  <span>Voir le projet C++</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "gamedev" ? (
            <motion.div
              key="gamedev"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="flex min-h-[340px] flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-[15px] font-medium text-[#F3F4F6]">
                    Architecture temps réel — Roblox Studio
                  </p>
                  <span className="rounded-[6px] border border-[#24242B] bg-[#0B0B0D] px-2.5 py-1 font-mono text-[12px] text-[#F3F4F6]">
                    Luau
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 font-mono text-[12px]">
                    <div className="rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-2.5">
                      <span className="block text-[#7B8291]">1. Client</span>
                      <span className="text-[#F3F4F6]">RemoteEvent:Fire</span>
                    </div>
                    <div className="rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-2.5">
                      <span className="block text-[#7B8291]">2. Autorité</span>
                      <span className="text-[#F3F4F6]">Guard + Cooldown</span>
                    </div>
                    <div className="rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-2.5">
                      <span className="block text-[#7B8291]">3. Sync</span>
                      <span className="text-[#F3F4F6]">Attributes / State</span>
                    </div>
                  </div>
                  <pre className="overflow-x-auto rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-3.5 font-mono text-[12px] leading-[1.6] text-[#D1D5DB]">
{`--!strict
ActionRemote.OnServerEvent:Connect(function(player: Player, id: unknown)
    if typeof(id) ~= "string" then return end
    MatchController.ExecuteValidatedAction(player, id)
end)`}
                  </pre>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#24242B] pt-3 text-[13px]">
                <span className="font-mono text-[12px] text-[#7B8291]">
                  Luau client/serveur
                </span>
                <Link
                  href="/projets/the-maze-roblox"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F3F4F6] transition-colors hover:text-[#E11D48]"
                >
                  <span>Ouvrir la fiche technique</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "web" ? (
            <motion.div
              key="web"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="flex min-h-[340px] flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div>
                  <p className="font-display text-[15px] font-medium text-[#F3F4F6]">
                    Architecture orientée données (Next.js App Router)
                  </p>
                  <p className="text-[13px] text-[#9CA3AF]">
                    Chaque vue de ce site consomme des modules TypeScript stricts séparés de l&apos;interface
                  </p>
                </div>

                <div className="space-y-2 rounded-[8px] border border-[#24242B] bg-[#0B0B0D] p-3.5 font-mono text-[12px] tabular-nums">
                  <div className="flex items-center justify-between border-b border-[#24242B] pb-2">
                    <span className="text-[#F3F4F6]">src/data/profile.ts</span>
                    <span className="text-[#9CA3AF]">
                      {profile.timeline.length} jalons, {profile.skillGroups.length} pôles
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#24242B] pb-2">
                    <span className="text-[#F3F4F6]">src/data/projects.ts</span>
                    <span className="text-[#9CA3AF]">
                      {projects.length} projets typés
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#24242B] pb-2">
                    <span className="text-[#F3F4F6]">src/app/page.tsx</span>
                    <span className="text-[#9CA3AF]">Hero, Parcours, Grille filtrable</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#F3F4F6]">src/app/projets/[slug]/page.tsx</span>
                    <span className="text-[#E11D48]">SSG generateStaticParams</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#24242B] pt-3 text-[13px]">
                <span className="font-mono text-[12px] text-[#7B8291]">
                  TypeScript strict, Tailwind CSS, Framer Motion
                </span>
                <Link
                  href="/#projets"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F3F4F6] transition-colors hover:text-[#E11D48]"
                >
                  <span>Détails d&apos;architecture</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
