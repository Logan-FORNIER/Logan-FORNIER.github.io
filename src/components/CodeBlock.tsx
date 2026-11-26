"use client";

import { useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";

interface CodeBlockProps {
  filename: string;
  language: string;
  caption: string;
  code: string;
}

export function CodeBlock({
  filename,
  language,
  caption,
  code,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-[12px] border border-[#24242B] bg-[#101014]">
      <div className="flex items-center justify-between gap-4 border-b border-[#24242B] bg-[#141418] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[12px] text-[#F3F4F6]">
          <FileCode2 className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} />
          <span>{filename}</span>
          <span className="rounded-[4px] border border-[#24242B] bg-[#0B0B0D] px-1.5 py-0.5 text-[11px] text-[#7B8291]">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-7 items-center gap-1.5 rounded-[6px] border border-[#24242B] bg-[#0B0B0D] px-2.5 text-[12px] font-medium text-[#D1D5DB] transition-colors duration-150 hover:border-[#34343F] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#E11D48]" strokeWidth={1.5} />
              <span>Copié</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.5} />
              <span>Copier</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.65] text-[#D1D5DB] sm:p-5">
        <code>{code}</code>
      </pre>

      <div className="border-t border-[#24242B] bg-[#141418]/60 px-4 py-2.5 text-[12px] text-[#9CA3AF]">
        {caption}
      </div>
    </div>
  );
}
