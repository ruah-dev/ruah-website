"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { AppWindow, ArrowRight, MapTrifold, TerminalWindow } from "@phosphor-icons/react";
import { MacWindow } from "@/components/shared/product";
import { InstallCommand } from "@/components/shared/terminal";
import { WorkflowDiagram } from "@/components/landing/workflow-diagram";
import { Phantom } from "@/components/brand/phantom";
import { cn } from "@/lib/utils";

const PRODUCTS = [
  {
    id: "app",
    label: "Desktop app",
    icon: AppWindow,
    line: "Ruah for Mac: a living map of your codebase that your agents work on.",
    href: "/app",
    cta: "See the Mac app",
  },
  {
    id: "map",
    label: "Claude Code plugin",
    icon: MapTrifold,
    line: "ruah map: type /ruah:map and the architecture opens above the prompt.",
    href: "/map",
    cta: "See the plugin",
  },
  {
    id: "cli",
    label: "CLI toolchain",
    icon: TerminalWindow,
    line: "Eight open-source tools behind one command: worktrees, guards, converters.",
    href: "/docs",
    cta: "Read the docs",
  },
] as const;

type ProductId = (typeof PRODUCTS)[number]["id"];

const CLI_LINES = [
  { cmd: "ruah orch", does: "one worktree per agent" },
  { cmd: "ruah conv", does: "API spec to agent tools" },
  { cmd: "ruah guard", does: "deterministic safety policies" },
  { cmd: "ruah verify", does: "machine-checked done criteria" },
];

/**
 * The hero's product stage. One framed window, three products.
 * The window starts tilted back and settles flat as it scrolls into view.
 */
export function ProductStage() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<ProductId>("app");
  const product = PRODUCTS.find((p) => p.id === active)!;

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rotateX = useTransform(progress, [0, 1], [14, 0]);
  const scale = useTransform(progress, [0, 1], [0.94, 1]);

  return (
    <div ref={ref} className="relative">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:pr-32">
        <div
          role="tablist"
          aria-label="Ruah products"
          className="inline-flex w-full gap-1 overflow-x-auto rounded-full border border-surface-3 bg-surface-1/70 p-1 backdrop-blur md:w-auto"
        >
          {PRODUCTS.map((p) => {
            const selected = p.id === active;
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`stage-tab-${p.id}`}
                aria-selected={selected}
                aria-controls="stage-panel"
                onClick={() => setActive(p.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400",
                  selected ? "text-surface-0" : "text-warm-400 hover:text-warm-100"
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="stage-pill"
                    className="absolute inset-0 rounded-full bg-warm-50"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={15} className="relative" />
                <span className="relative">{p.label}</span>
              </button>
            );
          })}
        </div>

        <Link
          href={product.href}
          className="group inline-flex items-center gap-2 text-sm text-warm-400 transition-colors hover:text-warm-100"
        >
          <span className="max-w-[44ch]">{product.line}</span>
          <ArrowRight size={14} weight="bold" className="shrink-0 text-ruah-400 transition-transform duration-300 group-hover:translate-x-1" />
          <span className="sr-only">{product.cta}</span>
        </Link>
      </div>

      <div className="relative mt-6 [perspective:1600px]">
        <div className="absolute inset-x-[8%] -top-6 bottom-[10%] rounded-[50%] bg-ruah-400/[0.09] blur-[120px]" aria-hidden />

        <motion.div
          id="stage-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${active}`}
          className="relative will-change-transform"
          style={reduced ? undefined : { rotateX, scale, transformOrigin: "50% 0%" }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: reduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {active === "app" && (
                <MacWindow
                  src="/app/advanced.webp"
                  alt="Ruah for Mac: projects and chats in the sidebar, a multi-repo architecture map and an element's details"
                  title="Ruah — acme-platform · invoices-api"
                  sizes="(min-width: 1280px) 1216px, 100vw"
                  priority
                />
              )}

              {active === "map" && (
                <MacWindow
                  src="/map/map.png"
                  alt="ruah map above the Claude Code prompt: external services, code, infrastructure and CI on one map"
                  title="claude — /ruah:map"
                  aspect="video"
                  sizes="(min-width: 1280px) 1216px, 100vw"
                />
              )}

              {active === "cli" && (
                <div className="overflow-hidden rounded-[var(--r-md)] border border-surface-3 bg-surface-1 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center gap-3 border-b border-surface-3 px-4 py-2.5">
                    <div className="flex gap-1.5" aria-hidden>
                      <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
                      <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
                      <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
                    </div>
                    <span className="font-mono text-[11px] text-warm-500">zsh — ruah</span>
                  </div>
                  <div className="grid grid-cols-1 gap-8 p-6 md:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                    <WorkflowDiagram />
                    <div>
                      <dl className="divide-y divide-surface-3 border-y border-surface-3">
                        {CLI_LINES.map((l) => (
                          <div key={l.cmd} className="flex items-baseline justify-between gap-4 py-3">
                            <dt className="font-mono text-[13px] text-ruah-300">{l.cmd}</dt>
                            <dd className="text-right text-sm text-warm-400">{l.does}</dd>
                          </div>
                        ))}
                      </dl>
                      <InstallCommand className="mt-6 w-fit max-w-full" />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="pointer-events-none absolute -top-14 right-6 hidden md:block">
          <Phantom expression="thinking" size={88} />
        </div>
      </div>
    </div>
  );
}
