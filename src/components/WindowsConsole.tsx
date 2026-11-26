"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ArrowUpRight,
  Binary,
  FileText,
  FolderOpen,
  Maximize2,
  Minimize2,
  Minus,
  Terminal,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import {
  ConsoleShellPane,
  type ConsoleTabId,
} from "@/components/ConsoleShellPane";
import { ConsoleTimelinePane } from "@/components/ConsoleTimelinePane";
import { ConsoleProjectsPane } from "@/components/ConsoleProjectsPane";
import { ConsoleLsbPane } from "@/components/ConsoleLsbPane";

const TABS: {
  id: ConsoleTabId;
  title: string;
  shortTitle: string;
  icon: typeof Terminal;
  shortcut: string;
}[] = [
  {
    id: "shell",
    title: "C:\\Users\\EL_IKO — Console",
    shortTitle: "Console",
    icon: Terminal,
    shortcut: "Alt+1",
  },
  {
    id: "parcours",
    title: "parcours.log",
    shortTitle: "parcours.log",
    icon: FileText,
    shortcut: "Alt+2",
  },
  {
    id: "projets",
    title: "projets.dir",
    shortTitle: "projets.dir",
    icon: FolderOpen,
    shortcut: "Alt+3",
  },
  {
    id: "lsb",
    title: "lsb_codec.exe",
    shortTitle: "lsb_codec.exe",
    icon: Binary,
    shortcut: "Alt+4",
  },
];

export function WindowsConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTabId>("shell");
  const [cwd, setCwd] = useState("C:\\Users\\EL_IKO");
  const [commandCount, setCommandCount] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [externalCommand, setExternalCommand] = useState<{
    id: number;
    value: string;
  } | null>(null);

  const triggerShellCommand = useCallback((cmd: string) => {
    setActiveTab("shell");
    setExternalCommand((prev) => ({
      id: (prev?.id ?? 0) + 1,
      value: cmd,
    }));
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API may be blocked in embedded contexts
    }
  }, []);

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        triggerShellCommand("cls");
        return;
      }
      if (e.altKey) {
        if (e.key === "1") {
          e.preventDefault();
          setActiveTab("shell");
        } else if (e.key === "2") {
          e.preventDefault();
          setActiveTab("parcours");
        } else if (e.key === "3") {
          e.preventDefault();
          setActiveTab("projets");
        } else if (e.key === "4") {
          e.preventDefault();
          setActiveTab("lsb");
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerShellCommand]);

  return (
    <div
      role="application"
      aria-label="Console Windows interactive — Logan Fornier (EL_IKO)"
      className="flex h-dvh w-full flex-col overflow-hidden bg-[#0B0B0D] text-[#F3F4F6]"
    >
      {/* Windows Terminal Titlebar & Tab Strip */}
      <header className="flex h-10 shrink-0 items-stretch justify-between border-b border-[#24242B] bg-[#141418] select-none">
        <div
          role="tablist"
          aria-label="Onglets de la console"
          className="flex min-w-0 flex-1 items-stretch overflow-x-auto"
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
                title={`${tab.title} (${tab.shortcut})`}
                onClick={() => setActiveTab(tab.id)}
                className={`group relative flex shrink-0 items-center gap-2 border-r border-[#24242B] px-3.5 font-mono text-[12px] transition-colors duration-150 sm:px-4 ${
                  isActive
                    ? "bg-[#0B0B0D] text-[#F3F4F6]"
                    : "bg-[#141418] text-[#9CA3AF] hover:bg-[#1B1B21] hover:text-[#F3F4F6]"
                }`}
              >
                {isActive ? (
                  <span
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#E11D48]"
                    aria-hidden="true"
                  />
                ) : null}
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? "text-[#E11D48]" : "text-[#7B8291] group-hover:text-[#9CA3AF]"
                  }`}
                  strokeWidth={1.5}
                />
                <span className="hidden md:inline">{tab.title}</span>
                <span className="md:hidden">{tab.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Authentic Windows 11 Caption Buttons */}
        <div className="flex shrink-0 items-stretch border-l border-[#24242B]">
          <button
            type="button"
            onClick={() => setActiveTab("shell")}
            aria-label="Revenir à l'invite de commande"
            title="Revenir à la console (Alt+1)"
            className="hidden h-full w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-150 hover:bg-[#1B1B21] hover:text-[#F3F4F6] sm:inline-flex"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={
              isFullscreen ? "Quitter le plein écran" : "Passer en plein écran"
            }
            title={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
            className="inline-flex h-full w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-150 hover:bg-[#1B1B21] hover:text-[#F3F4F6]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={() => triggerShellCommand("cls")}
            aria-label="Effacer la console"
            title="Effacer la console (cls)"
            className="inline-flex h-full w-11 items-center justify-center text-[#9CA3AF] transition-colors duration-150 hover:bg-[#E11D48] hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Main Active Console Viewport */}
      <main id="contenu" className="flex min-h-0 flex-1 flex-col">
        {activeTab === "shell" ? (
          <ConsoleShellPane
            cwd={cwd}
            onCwdChange={setCwd}
            onSwitchTab={setActiveTab}
            onCommandCountChange={setCommandCount}
            externalCommand={externalCommand}
          />
        ) : null}

        {activeTab === "parcours" ? <ConsoleTimelinePane /> : null}

        {activeTab === "projets" ? (
          <ConsoleProjectsPane
            onInspectInShell={(slug) => triggerShellCommand(`cat ${slug}`)}
          />
        ) : null}

        {activeTab === "lsb" ? <ConsoleLsbPane /> : null}
      </main>

      {/* Bottom Windows Terminal Status Bar */}
      <footer className="flex h-7 shrink-0 items-center justify-between gap-4 border-t border-[#24242B] bg-[#141418] px-3 font-mono text-[11px] text-[#7B8291] sm:px-4">
        <div className="flex min-w-0 items-center gap-3 tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-[#D1D5DB]">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E11D48]" aria-hidden="true" />
            <span className="truncate">{cwd}</span>
          </span>
          <span className="hidden text-[#34343F] sm:inline" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden text-[#34343F] md:inline" aria-hidden="true">
            |
          </span>
          <span className="hidden md:inline">
            {commandCount} cmd
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden lg:inline">
            Tab complétion / ↑↓ historique / Alt+1–4 onglets
          </span>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
          >
            <span>github.com/{profile.githubUsername}</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
        </div>
      </footer>
    </div>
  );
}
