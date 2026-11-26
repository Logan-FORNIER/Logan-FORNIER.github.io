"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft } from "lucide-react";
import { profile } from "@/data/profile";
import { projects, getProjectBySlug } from "@/data/projects";

export type ConsoleTabId = "shell" | "parcours" | "projets" | "lsb";

interface OutputColumns {
  left: string;
  right: string;
  subtext?: string;
  width?: "sm" | "md" | "lg";
}

interface OutputRow {
  id: string;
  kind:
    | "banner"
    | "prompt"
    | "text"
    | "muted"
    | "accent"
    | "error"
    | "code"
    | "divider";
  text: string;
  columns?: OutputColumns;
  promptPath?: string;
  href?: string;
  external?: boolean;
  actionCommand?: string;
  actionTab?: ConsoleTabId;
}

interface ConsoleShellPaneProps {
  cwd: string;
  onCwdChange: (nextCwd: string) => void;
  onSwitchTab: (tab: ConsoleTabId) => void;
  onCommandCountChange: (count: number) => void;
  externalCommand: { id: number; value: string } | null;
}

const KNOWN_COMMANDS = [
  "help",
  "whoami",
  "projets",
  "dir",
  "ls",
  "parcours",
  "timeline",
  "stack",
  "skills",
  "open",
  "cat",
  "type",
  "lsb",
  "cd",
  "github",
  "ver",
  "cls",
  "clear",
] as const;

const QUICK_COMMANDS = [
  { label: "help", cmd: "help" },
  { label: "whoami", cmd: "whoami" },
  { label: "parcours", cmd: "parcours" },
  { label: "projets", cmd: "projets" },
  { label: "stack", cmd: "stack" },
  { label: "lsb EL_IKO", cmd: "lsb EL_IKO" },
  { label: "github", cmd: "github" },
  { label: "cls", cmd: "cls" },
] as const;

const SAMPLE_RGB = [0xa4, 0x3c, 0x7e, 0x19, 0xd2, 0x58, 0x8f, 0x41] as const;

function buildInitialRows(): OutputRow[] {
  return [
    {
      id: "boot-1",
      kind: "text",
      text: "Windows Portfolio Console [Version 10.0.2026.1]",
    },
    {
      id: "boot-2",
      kind: "muted",
      text: "(c) Logan Fornier (EL_IKO). Gaming Campus Lyon — 1re année Bachelor G.Tech.",
    },
    {
      id: "boot-div",
      kind: "divider",
      text: "--------------------------------------------------------------------------------",
    },
    {
      id: "boot-3",
      kind: "prompt",
      promptPath: "C:\\Users\\EL_IKO",
      text: "whoami",
    },
    {
      id: "boot-4",
      kind: "accent",
      text: `${profile.name} (${profile.alias})  |  ${profile.location}`,
    },
    {
      id: "boot-5",
      kind: "text",
      text: `${profile.role} — ${profile.school} (Bac STI2D obtenu en 2026)`,
    },
    {
      id: "boot-6",
      kind: "muted",
      text: "Axes : C++ (BMP-Modifier, Console RPG, Morpion N×N, bot D++), Infra VMs (FiveM / GMod), Game Dev (Console RPG, The Maze)",
    },
    {
      id: "boot-7",
      kind: "muted",
      text: "Tape 'help' pour la liste des commandes, utilise Tab pour l'autocomplétion ou change d'onglet en haut.",
    },
  ];
}

function formatHex(v: number): string {
  return `0x${v.toString(16).toUpperCase().padStart(2, "0")}`;
}

function formatBin(v: number): string {
  return v.toString(2).padStart(8, "0");
}

export function ConsoleShellPane({
  cwd,
  onCwdChange,
  onSwitchTab,
  onCommandCountChange,
  externalCommand,
}: ConsoleShellPaneProps) {
  const router = useRouter();
  const [rows, setRows] = useState<OutputRow[]>(buildInitialRows);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>(["whoami"]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idSeqRef = useRef(100);
  const lastExternalIdRef = useRef<number>(0);

  function nextId(prefix: string): string {
    idSeqRef.current += 1;
    return `${prefix}-${idSeqRef.current}`;
  }

  // Inline Tab autocomplete suggestion
  const autocompleteHint = useMemo(() => {
    const raw = input;
    if (!raw.trim()) return "";
    const lower = raw.toLowerCase();
    const parts = lower.split(/\s+/);

    if (parts.length === 1 && !raw.endsWith(" ")) {
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(lower) && c !== lower);
      return match ? match.slice(lower.length) : "";
    }

    const first = parts[0] ?? "";
    const second = parts[1] ?? "";
    if (
      (first === "open" || first === "start" || first === "cat" || first === "type") &&
      parts.length === 2 &&
      !raw.endsWith(" ")
    ) {
      const match = projects.find(
        (p) => p.slug.startsWith(second) && p.slug !== second
      );
      return match ? match.slug.slice(second.length) : "";
    }

    return "";
  }, [input]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [rows]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    onCommandCountChange(cmdHistory.length);
  }, [cmdHistory.length, onCommandCountChange]);

  useEffect(() => {
    if (externalCommand && externalCommand.id !== lastExternalIdRef.current) {
      lastExternalIdRef.current = externalCommand.id;
      executeCommand(externalCommand.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalCommand]);

  function executeCommand(rawValue: string) {
    const trimmed = rawValue.trim();
    if (!trimmed) return;

    const tokens = trimmed.split(/\s+/);
    const cmd = (tokens[0] ?? "").toLowerCase();
    const arg = tokens.slice(1).join(" ").trim();
    const argLower = arg.toLowerCase();

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");

    if (cmd === "cls" || cmd === "clear") {
      setRows([
        {
          id: nextId("cls"),
          kind: "muted",
          text: "Console nettoyée. Tape 'help' pour afficher les commandes disponibles.",
        },
      ]);
      return;
    }

    const out: OutputRow[] = [
      {
        id: nextId("p"),
        kind: "prompt",
        promptPath: cwd,
        text: trimmed,
      },
    ];

    if (cmd === "help" || cmd === "/?") {
      out.push(
        { id: nextId("h"), kind: "accent", text: "Commandes disponibles :" },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  whoami", right: "Identité, formation et axes techniques" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  parcours [filtre]", right: "Chronologie 2019-2027 (formation | infra | cpp | gamedev | esport)" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  projets [filtre]", right: "Liste des projets (dir / ls) filtrable par domaine" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  cat <slug>", right: "Affiche la fiche technique et le code dans la console" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  open <slug>", right: "Ouvre la page dédiée /projets/<slug>" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  stack", right: "Socle technique (C++, D++, VMs, outils)" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  lsb [texte]", right: "Encode un texte en LSB BMP 24 bits directement ici" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  cd <dossier>", right: "Change de répertoire (Projets, Parcours, ..)" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  github", right: "Lien vers github.com/Logan-FORNIER" } },
        { id: nextId("h"), kind: "text", text: "", columns: { width: "md", left: "  cls", right: "Efface l'écran (raccourci Ctrl+L)" } },
        {
          id: nextId("h"),
          kind: "muted",
          text: "Astuce : les onglets en haut (parcours.log, projets.dir, lsb_codec.exe) ouvrent les vues dédiées.",
        }
      );
    } else if (cmd === "ver") {
      out.push(
        { id: nextId("v"), kind: "text", text: "Windows Portfolio Console [Version 10.0.2026.1]" },
        { id: nextId("v"), kind: "muted", text: "Runtime : Next.js 15 App Router / TypeScript strict / Tailwind CSS" }
      );
    } else if (cmd === "whoami") {
      out.push(
        { id: nextId("w"), kind: "accent", text: `${profile.name} (${profile.alias})` },
        { id: nextId("w"), kind: "text", text: "", columns: { width: "sm", left: "Statut  :", right: profile.role } },
        { id: nextId("w"), kind: "text", text: "", columns: { width: "sm", left: "École   :", right: profile.school } },
        { id: nextId("w"), kind: "text", text: "", columns: { width: "sm", left: "Diplôme :", right: "Baccalauréat technologique STI2D (avec mention, juin 2026)" } },
        { id: nextId("w"), kind: "text", text: "", columns: { width: "sm", left: "Ville   :", right: profile.location } },
        {
          id: nextId("w"),
          kind: "text",
          text: `GitHub  : ${profile.githubUrl}`,
          href: profile.githubUrl,
          external: true,
        },
        { id: nextId("w"), kind: "muted", text: profile.aboutSummary }
      );
    } else if (cmd === "stack" || cmd === "skills") {
      for (const group of profile.skillGroups) {
        out.push({ id: nextId("sg"), kind: "accent", text: `[${group.title}]` });
        for (const item of group.items) {
          const marker = item.primary ? "*" : "-";
          out.push({
            id: nextId("si"),
            kind: "text",
            text: "",
            columns: {
              width: "lg",
              left: `  ${marker} ${item.name}`,
              right: item.context,
            },
          });
        }
      }
      out.push({
        id: nextId("sn"),
        kind: "muted",
        text: "(*) axes principaux pratiqués en priorité",
      });
    } else if (cmd === "parcours" || cmd === "timeline") {
      const entries = profile.timeline.filter((e) => {
        if (!argLower || argLower === "tout" || argLower === "all") return true;
        if (argLower.includes("form")) return e.category === "Formation";
        if (
          argLower.includes("infra") ||
          argLower.includes("vm") ||
          argLower.includes("five") ||
          argLower.includes("gmod") ||
          argLower.includes("garry")
        ) {
          return e.category === "Infra & VMs";
        }
        if (argLower.includes("cpp") || argLower.includes("c++") || argLower.includes("sys") || argLower.includes("d++")) {
          return e.category === "C++ & Systèmes";
        }
        if (argLower.includes("game") || argLower.includes("roblox") || argLower.includes("luau")) {
          return e.category === "Game Dev";
        }
        if (argLower.includes("esport")) {
          return e.category === "Esport";
        }
        return true;
      });

      out.push({
        id: nextId("tl-h"),
        kind: "accent",
        text: `Chronologie (${entries.length} jalon${entries.length > 1 ? "s" : ""}) :`,
      });

      for (const entry of entries) {
        out.push({
          id: nextId("tl"),
          kind: "text",
          text: "",
          columns: {
            width: "lg",
            left: entry.period,
            right: `[${entry.category}]  ${entry.title}`,
            subtext: `${entry.context} — ${entry.summary}`,
          },
        });
      }

      out.push({
        id: nextId("tl-tab"),
        kind: "accent",
        text: "Ouvrir l'inspecteur interactif dans l'onglet parcours.log",
        actionTab: "parcours",
      });
    } else if (cmd === "projets" || cmd === "dir" || cmd === "ls") {
      const filtered = projects.filter((p) => {
        if (!argLower || argLower === "tous" || argLower === "all") return true;
        if (argLower.includes("cpp") || argLower.includes("c++") || argLower.includes("sys")) {
          return p.category === "C++ & Systèmes";
        }
        if (
          argLower.includes("game") ||
          argLower.includes("rpg") ||
          argLower.includes("roblox") ||
          argLower.includes("maze")
        ) {
          return p.category === "Game Dev";
        }
        return true;
      });

      out.push(
        {
          id: nextId("dir-h"),
          kind: "muted",
          text: `Répertoire de ${cwd}\\Projets (${filtered.length} élément${filtered.length > 1 ? "s" : ""})`,
        },
        {
          id: nextId("dir-c"),
          kind: "muted",
          text: `${"ANNÉE".padEnd(13, " ")}${"TECH".padEnd(15, " ")}${"SLUG".padEnd(28, " ")}TITRE`,
        }
      );

      for (const project of filtered) {
        out.push({
          id: nextId("pr"),
          kind: "text",
          text: `${project.year.padEnd(13, " ")}${project.primaryTech.padEnd(15, " ")}${project.slug.padEnd(28, " ")}${project.shortTitle}`,
          actionCommand: `cat ${project.slug}`,
        });
      }

      out.push({
        id: nextId("dir-hint"),
        kind: "muted",
        text: "Clique sur une ligne pour exécuter 'cat <slug>', tape 'open <slug>' ou ouvre l'onglet projets.dir.",
      });
    } else if (cmd === "cat" || cmd === "type") {
      if (!argLower) {
        out.push({
          id: nextId("err"),
          kind: "error",
          text: "Usage : cat <slug> (ex. cat steganographie-bmp). Tape 'projets' pour voir les slugs.",
        });
      } else {
        const project = getProjectBySlug(argLower);
        if (!project) {
          out.push({
            id: nextId("err"),
            kind: "error",
            text: `Fichier introuvable : '${arg}'. Tape 'projets' pour lister les slugs valides.`,
          });
        } else {
          out.push(
            {
              id: nextId("ct"),
              kind: "accent",
              text: `${project.title}  [${project.category} / ${project.year}]`,
            },
            { id: nextId("ct"), kind: "muted", text: project.context },
            { id: nextId("ct"), kind: "text", text: project.summary },
            {
              id: nextId("ct"),
              kind: "text",
              text: `Stack      : ${project.stack.join(", ")}`,
            },
            {
              id: nextId("ct"),
              kind: "text",
              text: `Specs      : ${project.specs.map((s) => `${s.label}=${s.value}`).join(" | ")}`,
            },
            ...(project.codeSample
              ? [
                  {
                    id: nextId("ct"),
                    kind: "muted" as const,
                    text: `--- ${project.codeSample.filename} ---`,
                  },
                  {
                    id: nextId("ct"),
                    kind: "code" as const,
                    text: project.codeSample.code,
                  },
                ]
              : []),
            {
              id: nextId("ct"),
              kind: "accent",
              text: `Ouvrir l'étude complète : /projets/${project.slug}`,
              href: `/projets/${project.slug}`,
            },
            {
              id: nextId("ct"),
              kind: "text",
              text: `${project.externalLabel ?? "GitHub"} : ${project.githubUrl}`,
              href: project.githubUrl,
              external: true,
            }
          );
        }
      }
    } else if (cmd === "open" || cmd === "start") {
      if (!argLower) {
        out.push({
          id: nextId("err"),
          kind: "error",
          text: "Usage : open <slug> (ex. open steganographie-bmp).",
        });
      } else {
        const project = getProjectBySlug(argLower);
        if (!project) {
          out.push({
            id: nextId("err"),
            kind: "error",
            text: `Slug inconnu : '${arg}'. Tape 'projets' pour lister les slugs valides.`,
          });
        } else {
          out.push({
            id: nextId("op"),
            kind: "accent",
            text: `Lancement de /projets/${project.slug}...`,
          });
          setRows((prev) => [...prev.slice(-140), ...out]);
          router.push(`/projets/${project.slug}`);
          return;
        }
      }
    } else if (cmd === "lsb") {
      const payload = arg || "IKO";
      const firstChar = payload[0] ?? "I";
      const byteVal = firstChar.charCodeAt(0) & 0xff;
      const bits = formatBin(byteVal);

      out.push(
        {
          id: nextId("l"),
          kind: "accent",
          text: `lsb_codec.exe --encode "${payload}" (en-tête BMP : 0x42 0x4D, offset 54 octets)`,
        },
        {
          id: nextId("l"),
          kind: "text",
          text: `Premier octet '${firstChar}' = ${formatHex(byteVal)} (${bits}) -> ${payload.length * 8} composantes RGB requises`,
        }
      );

      const lineParts = SAMPLE_RGB.map((raw, idx) => {
        const bit = Number(bits[idx] ?? "0");
        const enc = (raw & 0xfe) | bit;
        return `px[${idx}]:${formatHex(raw)}->${formatHex(enc)}(b${bit})`;
      });

      out.push(
        { id: nextId("l"), kind: "code", text: lineParts.slice(0, 4).join("  ") },
        { id: nextId("l"), kind: "code", text: lineParts.slice(4, 8).join("  ") },
        {
          id: nextId("l"),
          kind: "accent",
          text: "Ouvrir l'utilitaire visuel complet dans l'onglet lsb_codec.exe",
          actionTab: "lsb",
        }
      );
    } else if (cmd === "cd") {
      if (!argLower || argLower === "~" || argLower === "\\" || argLower === "/") {
        onCwdChange("C:\\Users\\EL_IKO");
      } else if (argLower === "..") {
        onCwdChange("C:\\Users\\EL_IKO");
      } else if (argLower === "projets" || argLower === "projects") {
        onCwdChange("C:\\Users\\EL_IKO\\Projets");
        out.push({
          id: nextId("cd"),
          kind: "muted",
          text: "Tape 'dir' pour lister les projets ou ouvre l'onglet projets.dir.",
        });
      } else if (argLower === "parcours") {
        onCwdChange("C:\\Users\\EL_IKO\\Parcours");
        out.push({
          id: nextId("cd"),
          kind: "muted",
          text: "Tape 'parcours' pour afficher la chronologie ou ouvre l'onglet parcours.log.",
        });
      } else {
        out.push({
          id: nextId("err"),
          kind: "error",
          text: `Le chemin d'accès spécifié est introuvable : '${arg}'. Dossiers valides : Projets, Parcours.`,
        });
      }
    } else if (cmd === "github") {
      out.push({
        id: nextId("gh"),
        kind: "accent",
        text: `Profil GitHub : ${profile.githubUrl}`,
        href: profile.githubUrl,
        external: true,
      });
    } else if (cmd === "echo") {
      out.push({ id: nextId("ec"), kind: "text", text: arg });
    } else {
      out.push({
        id: nextId("err"),
        kind: "error",
        text: `'${cmd}' n'est pas reconnu en tant que commande interne ou externe. Tape 'help' pour la liste.`,
      });
    }

    setRows((prev) => [...prev.slice(-140), ...out]);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      if (autocompleteHint) {
        setInput((prev) => prev + autocompleteHint);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx =
        historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx] ?? "");
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex >= cmdHistory.length - 1) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx] ?? "");
      }
    }
  }

  function handleAreaClick() {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    inputRef.current?.focus();
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#0B0B0D]">
      {/* Scrollable Windows Console buffer */}
      <div
        ref={scrollRef}
        onClick={handleAreaClick}
        className="flex-1 cursor-text overflow-y-auto px-4 py-4 font-mono text-[13px] leading-[1.65] sm:px-6 sm:py-5 sm:text-[14px]"
        aria-live="polite"
      >
        <div className="mx-auto max-w-5xl space-y-1">
          {rows.map((row) => {
            if (row.kind === "divider") {
              return (
                <div
                  key={row.id}
                  className="overflow-hidden py-1 text-[#24242B] select-none"
                  aria-hidden="true"
                >
                  {row.text}
                </div>
              );
            }

            if (row.kind === "prompt") {
              return (
                <div key={row.id} className="flex flex-wrap items-baseline gap-2 pt-3">
                  <span className="text-[#E11D48] select-none">
                    {row.promptPath ?? cwd}&gt;
                  </span>
                  <span className="text-[#F3F4F6]">{row.text}</span>
                </div>
              );
            }

            if (row.kind === "code") {
              return (
                <pre
                  key={row.id}
                  className="my-2 overflow-x-auto rounded-[8px] border border-[#24242B] bg-[#141418] p-3.5 text-[12px] leading-[1.6] text-[#D1D5DB] sm:text-[13px]"
                >
                  <code>{row.text}</code>
                </pre>
              );
            }

            if (row.href) {
              return (
                <div key={row.id} className="py-0.5">
                  {row.external ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-[#F3F4F6] underline decoration-[#34343F] underline-offset-4 transition-colors hover:text-[#E11D48] hover:decoration-[#E11D48]"
                    >
                      <span>{row.text}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <Link
                      href={row.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-[#F3F4F6] underline decoration-[#E11D48] underline-offset-4 transition-colors hover:text-[#E11D48]"
                    >
                      <span>{row.text}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
              );
            }

            if (row.actionCommand) {
              const targetCmd = row.actionCommand;
              return (
                <div key={row.id}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      executeCommand(targetCmd);
                    }}
                    className="block w-full rounded-[4px] px-1.5 py-0.5 text-left whitespace-pre text-[#D1D5DB] transition-colors hover:bg-[#141418] hover:text-[#F3F4F6]"
                  >
                    {row.text}
                  </button>
                </div>
              );
            }

            if (row.actionTab) {
              const targetTab = row.actionTab;
              return (
                <div key={row.id} className="pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSwitchTab(targetTab);
                    }}
                    className="inline-flex items-center gap-1.5 text-[#F3F4F6] underline decoration-[#E11D48] underline-offset-4 transition-colors hover:text-[#E11D48]"
                  >
                    <span>{row.text}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  </button>
                </div>
              );
            }

            if (row.columns) {
              const gridCols =
                row.columns.width === "sm"
                  ? "sm:grid-cols-[11ch_minmax(0,1fr)]"
                  : row.columns.width === "md"
                    ? "sm:grid-cols-[22ch_minmax(0,1fr)]"
                    : "sm:grid-cols-[31ch_minmax(0,1fr)]";

              return (
                <div
                  key={row.id}
                  className={`grid grid-cols-1 gap-x-3 ${gridCols} ${
                    row.columns.subtext ? "py-1" : ""
                  }`}
                >
                  <span className="whitespace-pre text-[#D1D5DB] tabular-nums">
                    {row.columns.left}
                  </span>
                  <div className="min-w-0 space-y-0.5 pl-3 sm:pl-0">
                    <div className="break-words text-[#F3F4F6]">
                      {row.columns.right}
                    </div>
                    {row.columns.subtext ? (
                      <div className="break-words text-[#9CA3AF]">
                        {row.columns.subtext}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={row.id}
                className={`whitespace-pre-wrap break-words ${row.kind === "error"
                    ? "text-[#FB7185]"
                    : row.kind === "accent"
                      ? "pt-1 font-medium text-[#F3F4F6]"
                      : row.kind === "muted"
                        ? "text-[#9CA3AF]"
                        : "text-[#D1D5DB]"
                  }`}
              >
                {row.text}
              </div>
            );
          })}

          {/* Live active Windows Console prompt inline at the bottom of the buffer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeCommand(input);
            }}
            className="flex items-center gap-2 pt-3"
          >
            <label htmlFor="win-console-input" className="sr-only">
              Ligne de commande Windows Console
            </label>
            <span className="shrink-0 text-[#E11D48] select-none">{cwd}&gt;</span>
            <div className="relative flex flex-1 items-center">
              <input
                ref={inputRef}
                id="win-console-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="help, projets, parcours, cat steganographie-bmp"
                className="w-full bg-transparent font-mono text-[13px] text-[#F3F4F6] placeholder:text-[#565B68] focus:outline-none sm:text-[14px]"
              />
              {autocompleteHint ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center font-mono text-[13px] text-transparent sm:text-[14px]"
                >
                  <span className="whitespace-pre">{input}</span>
                  <span className="text-[#565B68]">{autocompleteHint}</span>
                </span>
              ) : null}
            </div>
            <button
              type="submit"
              aria-label="Exécuter"
              className="hidden h-7 shrink-0 items-center gap-1 rounded-[5px] border border-[#24242B] bg-[#141418] px-2 font-mono text-[11px] text-[#9CA3AF] transition-colors hover:border-[#34343F] hover:text-[#F3F4F6] sm:inline-flex"
            >
              <CornerDownLeft className="h-3 w-3" strokeWidth={1.5} />
              <span>Entrée</span>
            </button>
          </form>
        </div>
      </div>

      {/* Integrated quick-run command strip inside the console window */}
      <div className="border-t border-[#24242B] bg-[#101014] px-4 py-2 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto">
          <span className="shrink-0 font-mono text-[11px] text-[#7B8291]">
            Exécution rapide :
          </span>
          {QUICK_COMMANDS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => executeCommand(item.cmd)}
              className="shrink-0 rounded-[5px] border border-[#24242B] bg-[#141418] px-2.5 py-1 font-mono text-[12px] text-[#D1D5DB] transition-colors duration-150 hover:border-[#E11D48] hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
