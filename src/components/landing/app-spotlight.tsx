"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AppleLogo, ArrowRight } from "@phosphor-icons/react";
import { Section } from "@/components/shared/section";
import { MacWindow, Marquee } from "@/components/shared/product";
import { appAgents, appVersion } from "@/config/app";

/**
 * Landing spotlight for Ruah, the macOS desktop app.
 * Copy left, two overlapping app windows right (Home slides up over the map).
 */
export function AppSpotlight() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const frontY = useTransform(scrollYProgress, [0, 1], [60, -40]);

  return (
    <Section id="app" className="relative z-10 overflow-x-clip">
      <div ref={ref} className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-surface-3 bg-surface-1/60 px-3 py-1.5">
            <AppleLogo size={12} weight="fill" className="text-warm-300" />
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-warm-300">
              Ruah for macOS &middot; {appVersion}
            </span>
          </div>

          <h2 className="mt-5 text-display text-4xl md:text-5xl">
            Your codebase as a living map.{" "}
            <span className="italic text-ruah-400">Your agents work on it.</span>
          </h2>

          <p className="mt-5 max-w-[52ch] leading-relaxed text-warm-400">
            Open a repo, or several, and Ruah draws what&apos;s in it: services
            down to files and symbols, the infrastructure that ships them, and
            the cloud resources behind them, healthy or not. Click an element,
            ask about it, and watch the map update as the agent edits your code.
          </p>

          <div className="mt-8 border-y border-surface-3 py-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-600">
              Works with
            </p>
            <p className="mt-2 text-sm text-warm-300">{appAgents.join(" · ")}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/app"
              className="group inline-flex items-center gap-3 rounded-full bg-warm-50 px-6 py-3.5 text-sm font-medium text-surface-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400"
            >
              See the desktop app
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface-0/10 transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
            <Link
              href="/app#download"
              className="inline-flex items-center gap-2.5 rounded-full border border-surface-3 px-6 py-3.5 text-sm font-medium text-warm-200 transition-all duration-500 hover:border-warm-600 hover:text-warm-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400"
            >
              <AppleLogo size={15} weight="fill" />
              Download for Mac
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative pb-16 sm:pb-24"
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 -m-10 rounded-[50%] bg-ruah-400/[0.06] blur-[100px]" aria-hidden />
          <MacWindow
            src="/app/map-iac.webp"
            alt="The Ruah map: services, infrastructure as code and data in lanes"
            title="Ruah — acme-infra · Map"
            className="relative w-[92%]"
          />
          <motion.div
            className="absolute bottom-0 right-0 w-[62%]"
            style={reduced ? undefined : { y: frontY }}
          >
            <MacWindow
              src="/app/home.webp"
              alt="Ruah Home: project cards sorted by what needs attention"
              title="Ruah — Home"
              sizes="(min-width: 1024px) 34vw, 62vw"
            />
          </motion.div>
        </motion.div>
      </div>

      <Marquee
        className="mt-16"
        items={["Map", "Journeys", "Agents", "Cloud, live", "Live preview", "Terminal", "⌘K launcher", "Usage & limits", "Extensions", "Issues & tasks", "draw.io export", "Branch switching"]}
      />
    </Section>
  );
}
