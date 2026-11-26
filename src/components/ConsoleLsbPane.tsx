"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SAMPLE_PIXEL_BYTES = [0xa4, 0x3c, 0x7e, 0x19, 0xd2, 0x58, 0x8f, 0x41] as const;

function formatHex(byte: number): string {
  return `0x${byte.toString(16).toUpperCase().padStart(2, "0")}`;
}

function formatBin(byte: number): string {
  return byte.toString(2).padStart(8, "0");
}

export function ConsoleLsbPane() {
  const [payload, setPayload] = useState("EL_IKO");
  const [charIndex, setCharIndex] = useState(0);

  const safePayload = payload.length > 0 ? payload : "A";
  const clampedIndex = Math.min(charIndex, safePayload.length - 1);
  const selectedChar = safePayload[clampedIndex] ?? "A";
  const charCode = selectedChar.charCodeAt(0) & 0xff;
  const charBits = formatBin(charCode).split("");

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#0B0B0D] px-4 py-5 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#24242B] pb-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-[12px] text-[#7B8291]">
              <span className="text-[#E11D48]">C:\Users\EL_IKO\Tools&gt;</span>{" "}
              lsb_codec.exe --mode=inspect --bpp=24
            </p>
            <h1 className="font-display text-[24px] font-medium tracking-[-0.02em] text-[#F3F4F6] sm:text-[28px]">
              Inspecteur binaire LSB (Stéganographie BMP)
            </h1>
            <p className="max-w-[62ch] text-[14px] text-[#9CA3AF]">
              Démonstrateur interactif du projet BMP-Modifier : chaque bit d&apos;un caractère ASCII remplace le bit de poids faible du canal Rouge (rowPixel[x * 3 + 2], ordre BGR) jusqu&apos;au terminateur &apos;\0&apos;.
            </p>
          </div>

          <Link
            href="/projets/steganographie-bmp"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[7px] bg-[#E11D48] px-4 font-mono text-[12px] font-medium text-white transition-colors hover:bg-[#BE123C]"
          >
            <span>Ouvrir l&apos;étude C++</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Input controls */}
        <div className="grid grid-cols-1 gap-4 rounded-[10px] border border-[#24242B] bg-[#141418] p-4 sm:grid-cols-12 sm:items-center">
          <div className="space-y-1.5 sm:col-span-5">
            <label
              htmlFor="console-lsb-payload"
              className="block font-mono text-[12px] text-[#9CA3AF]"
            >
              Message ASCII à dissimuler
            </label>
            <input
              id="console-lsb-payload"
              type="text"
              maxLength={16}
              value={payload}
              onChange={(e) => {
                setPayload(e.target.value);
                setCharIndex(0);
              }}
              className="h-10 w-full rounded-[7px] border border-[#24242B] bg-[#0B0B0D] px-3 font-mono text-[14px] text-[#F3F4F6] focus:border-[#E11D48] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-7">
            <span className="block font-mono text-[12px] text-[#9CA3AF]">
              Sélectionner l&apos;octet à inspecter ({safePayload.length + 1} octet(s) avec &apos;\0&apos;,{" "}
              {(safePayload.length + 1) * 8} pixels requis)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {safePayload.split("").map((ch, idx) => {
                const isSelected = idx === clampedIndex;
                return (
                  <button
                    key={`${ch}-${idx}`}
                    type="button"
                    onClick={() => setCharIndex(idx)}
                    className={`h-9 min-w-9 rounded-[6px] border px-2 font-mono text-[13px] transition-colors ${
                      isSelected
                        ? "border-[#E11D48] bg-[#E11D48] text-white"
                        : "border-[#24242B] bg-[#0B0B0D] text-[#D1D5DB] hover:border-[#34343F]"
                    }`}
                  >
                    {ch === " " ? "SPC" : ch}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Header metadata strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-[12px] tabular-nums">
          <div className="rounded-[8px] border border-[#24242B] bg-[#141418] p-3.5">
            <span className="block text-[#7B8291]">Signature BMP</span>
            <span className="mt-1 block text-[#F3F4F6]">0x42 0x4D (&apos;BM&apos;)</span>
          </div>
          <div className="rounded-[8px] border border-[#24242B] bg-[#141418] p-3.5">
            <span className="block text-[#7B8291]">Offset pixels</span>
            <span className="mt-1 block text-[#F3F4F6]">0x00000036 (54 o)</span>
          </div>
          <div className="rounded-[8px] border border-[#24242B] bg-[#141418] p-3.5">
            <span className="block text-[#7B8291]">Caractère actif</span>
            <span className="mt-1 block text-[#F3F4F6]">
              &apos;{selectedChar}&apos; ({formatHex(charCode)})
            </span>
          </div>
          <div className="rounded-[8px] border border-[#24242B] bg-[#141418] p-3.5">
            <span className="block text-[#7B8291]">Binaire 8 bits</span>
            <span className="mt-1 block text-[#E11D48]">{formatBin(charCode)}</span>
          </div>
        </div>

        {/* 8-byte LSB mutation table */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SAMPLE_PIXEL_BYTES.map((rawByte, idx) => {
            const bit = Number(charBits[idx] ?? "0");
            const encoded = (rawByte & 0xfe) | bit;
            const changed = encoded !== rawByte;
            const binStr = formatBin(encoded);
            return (
              <div
                key={idx}
                className="rounded-[8px] border border-[#24242B] bg-[#141418] p-3.5 font-mono tabular-nums"
              >
                <div className="flex items-center justify-between text-[11px] text-[#7B8291]">
                  <span>bit[{7 - idx}] = {bit}</span>
                  <span>
                    {formatHex(rawByte)} → {formatHex(encoded)}
                  </span>
                </div>
                <div className="mt-2 text-[13px] tracking-[0.04em] text-[#9CA3AF]">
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
                <div className="mt-1.5 text-[11px] text-[#7B8291]">
                  {changed ? "LSB modifié (±1)" : "LSB inchangé"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
