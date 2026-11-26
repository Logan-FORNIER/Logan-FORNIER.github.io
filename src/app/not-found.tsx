import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex h-dvh w-full flex-col bg-[#0B0B0D] font-mono text-[#F3F4F6]">
      <header className="flex h-10 items-center gap-2 border-b border-[#24242B] bg-[#141418] px-4 text-[12px] text-[#9CA3AF]">
        <Terminal className="h-3.5 w-3.5 text-[#E11D48]" strokeWidth={1.5} />
        <span>C:\Users\EL_IKO — Erreur 404</span>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6">
        <p className="text-[13px] text-[#E11D48]">
          C:\Users\EL_IKO&gt; ERROR_PATH_NOT_FOUND (0x00000194)
        </p>
        <h1 className="mt-3 font-display text-[32px] font-medium tracking-[-0.025em] text-[#F3F4F6]">
          Chemin introuvable
        </h1>
        <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-[#9CA3AF]">
          Le chemin demandé ne correspond à aucune route ni aucun slug de projet enregistré.
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#24242B] bg-[#141418] px-4 text-[13px] text-[#F3F4F6] transition-colors hover:border-[#E11D48] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Revenir à C:\Users\EL_IKO&gt;</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
