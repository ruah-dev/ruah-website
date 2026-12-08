"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Screen {
  id: string;
  label: string;
  title: string;
  body: string;
  src: string;
  alt: string;
}

const ADVANCE_MS = 6500;

/**
 * Product screenshots: a numbered list on the left, the screen on the right.
 * Advances on its own until the viewer picks one; pauses while hovered and
 * never auto-advances with reduced motion.
 */
export function ScreenGallery({
  screens,
  id,
  aspect = "video",
  chrome = "plain",
  note,
}: {
  screens: Screen[];
  /** Unique per gallery on a page; used for ARIA wiring. */
  id: string;
  aspect?: "video" | "mac";
  /** "mac" draws a macOS title bar above the screenshot. */
  chrome?: "plain" | "mac";
  note?: string;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [hovering, setHovering] = useState(false);
  const auto = !reduced && !held && !hovering;
  const screen = screens[index];
  const panelId = `${id}-panel`;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % screens.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [auto, index, screens.length]);

  return (
    <div
      className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className="flex flex-col divide-y divide-surface-3 self-start border-y border-surface-3"
        role="tablist"
        aria-label="Screens"
        aria-orientation="vertical"
      >
        {screens.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`${id}-tab-${s.id}`}
              aria-selected={active}
              aria-controls={panelId}
              onClick={() => {
                setIndex(i);
                setHeld(true);
              }}
              className="group relative w-full py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400"
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums transition-colors duration-300",
                    active ? "text-ruah-400" : "text-warm-600"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "text-display text-lg md:text-xl transition-colors duration-300",
                    active ? "text-warm-50" : "text-warm-500 group-hover:text-warm-300"
                  )}
                >
                  {s.title}
                </span>
              </div>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pl-9 pt-2 text-sm leading-relaxed text-warm-400">{s.body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              {active && (
                <span className="absolute bottom-0 left-0 h-px w-full overflow-hidden" aria-hidden>
                  <motion.span
                    key={`${s.id}-${auto}`}
                    className="block h-full origin-left bg-ruah-400"
                    initial={{ scaleX: auto ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: auto ? ADVANCE_MS / 1000 : 0, ease: "linear" }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${screen.id}`}
        className="relative overflow-hidden rounded-[var(--r-md)] border border-surface-3 bg-surface-1 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] lg:sticky lg:top-24"
      >
        {chrome === "mac" && (
          <div className="flex items-center gap-3 border-b border-surface-3 px-4 py-2.5">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
              <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
              <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
            </div>
            <span className="font-mono text-[11px] text-warm-500">Ruah &mdash; {screen.label}</span>
          </div>
        )}
        <div className={cn("relative", aspect === "mac" ? "aspect-[16/10]" : "aspect-video")}>
          <AnimatePresence initial={false}>
            <motion.div
              key={screen.id}
              className="absolute inset-0"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover object-top"
                priority={index === 0}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {note && (
          <div className="flex items-center justify-between gap-4 border-t border-surface-3 px-4 py-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-500">
              {screen.label}
            </span>
            <span className="truncate font-mono text-[11px] text-warm-600">{note}</span>
          </div>
        )}
      </div>
    </div>
  );
}
