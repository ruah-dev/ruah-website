"use client";

import { motion, useReducedMotion } from "framer-motion";
import { InstallCommand } from "@/components/shared/terminal";
import { AppleLogo, ArrowRight, GithubLogo } from "@phosphor-icons/react";
import Link from "next/link";
import { ProductStage } from "@/components/landing/product-stage";

/**
 * SplitText — reveals text word-by-word.
 * Unlike the previous implementation, the initial rendered state is the
 * final state (revealed). JS then applies the animation on top. If JS fails
 * or is disabled, the text is still visible.
 */
function SplitText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={reduced ? { y: 0, rotateX: 0 } : { y: "40%", rotateX: -40, opacity: 0 }}
            animate={{ y: "0%", rotateX: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: delay + wi * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "bottom" }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          {/* Left: eyebrow + headline */}
          <div className="relative z-10">
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-surface-3 bg-surface-1/60 px-3 py-1.5 backdrop-blur"
              initial={reduced ? undefined : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="relative flex h-2 w-2">
                {!reduced && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-ruah-400 opacity-60 animate-ping" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ruah-400" />
              </span>
              <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-warm-300">
                Mac app &middot; Claude Code plugin &middot; Open-source CLI
              </span>
            </motion.div>

            <h1 className="mt-5 text-display text-[2.5rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.25rem] [perspective:800px]">
              <SplitText text="The toolchain for" delay={0.15} />
              <br />
              <span className="italic text-ruah-400">
                <SplitText text="AI-native" delay={0.45} />
              </span>{" "}
              <SplitText text="development." delay={0.6} />
            </h1>
          </div>

          {/* Right: lede + CTAs */}
          <motion.div
            className="relative z-10 lg:pb-3"
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-warm-300">
              Ruah maps your codebase into a living architecture, gives every
              agent its own worktree, and turns any API into agent-ready tools.
              Built for Claude Code, Cursor, Codex, OpenCode &mdash; and
              whatever ships next.
            </p>

            <div className="mt-7 flex flex-col gap-4">
              <InstallCommand className="w-fit max-w-full" />

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/app"
                  className="group inline-flex items-center gap-3 rounded-full bg-warm-50 px-6 py-3.5 text-sm font-medium text-surface-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:shadow-[0_0_40px_-8px_rgba(240,238,233,0.3)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400"
                >
                  <AppleLogo size={15} weight="fill" />
                  Get the Mac app
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface-0/10 transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight size={13} weight="bold" />
                  </span>
                </Link>

                <Link
                  href="/docs"
                  className="inline-flex items-center gap-3 rounded-full border border-surface-3 px-6 py-3.5 text-sm font-medium text-warm-200 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-warm-600 hover:text-warm-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400"
                >
                  Start in 60s
                </Link>

                <a
                  href="https://github.com/ruah-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ruah on GitHub"
                  className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border border-surface-3 text-warm-200 transition-all duration-500 hover:border-warm-600 hover:text-warm-100 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400"
                >
                  <GithubLogo size={17} weight="fill" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product stage: desktop app / plugin / CLI */}
        <motion.div
          className="mt-14 md:mt-20"
          initial={reduced ? undefined : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductStage />
        </motion.div>
      </div>
    </section>
  );
}
