"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "@phosphor-icons/react";
import { mapInstall } from "@/config/map";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "claude", label: "In Claude Code", prompt: ">" },
  { id: "shell", label: "From your shell", prompt: "$" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function PluginInstall({
  className,
  layoutScope = "install",
}: {
  className?: string;
  /** Unique per instance so two installs on one page don't share an indicator. */
  layoutScope?: string;
}) {
  const [tab, setTab] = useState<TabId>("claude");
  const [copied, setCopied] = useState(false);
  const active = TABS.find((t) => t.id === tab)!;
  const lines = mapInstall[tab];

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the commands stay selectable.
    }
  }

  return (
    <div
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-[var(--r-md)] border border-surface-3 bg-surface-1",
        className
      )}
    >
      <div className="flex items-center gap-1 border-b border-surface-3 px-2 py-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={cn(
              "relative rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors duration-300",
              tab === t.id ? "text-warm-100" : "text-warm-500 hover:text-warm-300"
            )}
          >
            {tab === t.id && (
              <motion.span
                layoutId={`${layoutScope}-tab`}
                className="absolute inset-0 rounded-md bg-surface-3"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={copy}
          aria-label="Copy install commands"
          className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] text-warm-500 transition-colors hover:text-warm-200 active:scale-[0.97]"
        >
          {copied ? (
            <Check size={13} weight="bold" className="text-ruah-400" />
          ) : (
            <Copy size={13} />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-7">
        {lines.map((line) => (
          <div key={line} className="whitespace-pre">
            <span className="select-none text-ruah-400">{active.prompt} </span>
            <span className="text-warm-200">{line}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}
