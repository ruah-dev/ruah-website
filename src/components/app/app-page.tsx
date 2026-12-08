"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AppleLogo, ArrowRight, GithubLogo } from "@phosphor-icons/react";
import { Section } from "@/components/shared/section";
import { ScreenGallery } from "@/components/shared/screen-gallery";
import {
  FeatureGrid,
  MacWindow,
  Marquee,
  SectionHeading,
  btnGhost,
  btnPrimary,
} from "@/components/shared/product";
import { Phantom } from "@/components/brand/phantom";
import {
  appAgents,
  appClouds,
  appFeatures,
  appInstallSteps,
  appLinks,
  appScreens,
  appVersion,
} from "@/config/app";

const EASE = [0.22, 1, 0.36, 1] as const;

const LOCAL_FIRST = [
  { value: "0", label: "Ruah servers. The daemon runs next to your code." },
  { value: "0", label: "accounts to make. Your agent and cloud logins stay yours." },
  { value: "0", label: "telemetry events. Secrets live in the macOS Keychain." },
];

function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-surface-3 bg-surface-1/60 px-3 py-1.5 backdrop-blur">
              <AppleLogo size={12} weight="fill" className="text-warm-300" />
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-warm-300">
                Ruah for macOS &middot; {appVersion}
              </span>
            </div>
            <h1 className="mt-5 text-display text-[2.5rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              See the whole system.
              <br />
              <span className="italic text-ruah-400">Let agents build it.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <p className="max-w-[48ch] text-lg leading-relaxed text-warm-300">
              Ruah maps any codebase into a living architecture and lets coding
              agents work on it. Click an element, ask about it, and the map
              updates while you watch.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#download" className={btnPrimary}>
                <AppleLogo size={15} weight="fill" />
                Download for Mac
              </a>
              <a href={appLinks.repo} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <GithubLogo size={15} weight="fill" />
                Source
              </a>
            </div>
            <p className="mt-4 font-mono text-[11px] text-warm-600">
              Apple silicon &middot; local-first &middot; no account, no telemetry
            </p>
          </motion.div>
        </div>

        <motion.div
          className="relative mt-20"
          initial={reduced ? undefined : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        >
          <div className="absolute inset-x-10 -top-10 bottom-0 rounded-[50%] bg-ruah-400/[0.07] blur-[120px]" aria-hidden />
          <MacWindow
            src="/app/advanced.webp"
            alt="Ruah's Advanced layout: projects and chats in the sidebar, a multi-repo map and an element's details"
            title="Ruah — acme-platform · invoices-api"
            className="relative"
            sizes="(min-width: 1280px) 1216px, 100vw"
            priority
          />
          <div className="pointer-events-none absolute -top-14 right-4 md:-top-16 md:right-10">
            <Phantom expression="agent" size={88} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-10 border-y border-surface-3 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ruah-400">Agents</p>
          <p className="mt-2 text-display text-2xl text-warm-100">Bring the one you already use.</p>
        </div>
        <Marquee items={appAgents.concat(["Claude Agent SDK", "Agent Client Protocol", "MCP"])} />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ruah-400">Cloud</p>
          <p className="mt-2 text-display text-2xl text-warm-100">Read-only, through their own CLIs.</p>
        </div>
        <Marquee items={appClouds} />
      </div>
    </Section>
  );
}

function LocalFirst() {
  const reduced = useReducedMotion();
  return (
    <Section>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <SectionHeading eyebrow="Local-first" title="There is no Ruah server." accent="Only your Mac.">
          The daemon runs next to your code with your own agent and cloud
          logins. What your shell profile exports reaches agents and CLIs, even
          when Ruah starts from the Dock.
        </SectionHeading>
        <dl className="grid grid-cols-1 divide-y divide-surface-3 border-y border-surface-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {LOCAL_FIRST.map((f, i) => (
            <motion.div
              key={f.label}
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="py-6 sm:px-6 sm:first:pl-0"
            >
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-display text-5xl text-warm-100">{f.value}</dd>
              <dd className="mt-2 text-sm leading-snug text-warm-500">{f.label}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Download() {
  const reduced = useReducedMotion();
  return (
    <Section id="download" className="scroll-mt-20">
      <div className="overflow-hidden rounded-[var(--r-md)] border border-surface-3 bg-surface-1">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr]">
          <div className="border-b border-surface-3 p-8 md:p-10 lg:border-b-0 lg:border-r">
            <Phantom expression="success" size={64} />
            <h2 className="mt-6 text-display text-4xl">
              Get Ruah <span className="italic text-ruah-400">for Mac.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-warm-400">
              macOS on Apple silicon. Claude Code comes bundled; other agents and
              CLIs are picked up from your PATH, and anything missing just stays
              quiet. <code className="font-mono text-warm-300">ruah app doctor</code> lists what it finds.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <a href={appLinks.releases} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                <AppleLogo size={15} weight="fill" />
                Download the .dmg
                <ArrowRight size={13} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href={appLinks.changelog} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                Read the changelog
              </a>
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-warm-600">
              Early alpha. Builds are ad-hoc signed, not yet notarized.
            </p>
          </div>

          <ol className="divide-y divide-surface-3">
            {appInstallSteps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={reduced ? undefined : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="flex gap-6 p-8 md:p-10"
              >
                <span className="font-mono text-[11px] tabular-nums text-ruah-400">0{i + 1}</span>
                <div>
                  <h3 className="text-display text-2xl text-warm-100">{s.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-warm-400">{s.body}</p>
                </div>
              </motion.li>
            ))}
            <li className="p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-600">Or build it yourself</p>
              <pre className="mt-3 overflow-x-auto rounded-md bg-surface-0 px-4 py-3 font-mono text-[12px] leading-6 text-warm-300">
{`git clone https://github.com/ruah-dev/ruah-app.git && cd ruah-app
pnpm install && (cd ui && bun install)
pnpm app`}
              </pre>
            </li>
          </ol>
        </div>
      </div>
    </Section>
  );
}

function CrossLink() {
  return (
    <Section className="pt-0 md:pt-0">
      <Link
        href="/map"
        className="group flex flex-col gap-4 border-t border-surface-3 pt-10 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-600">Live in the terminal?</p>
          <p className="mt-2 text-display text-3xl text-warm-200 transition-colors duration-500 group-hover:text-ruah-400">
            ruah map puts the map inside Claude Code.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-sm text-warm-400 transition-colors group-hover:text-warm-100">
          See the plugin
          <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </Section>
  );
}

export function AppPage() {
  return (
    <>
      <Hero />

      <Section id="tour">
        <SectionHeading eyebrow="The tour" title="Six screens," accent="one workspace." className="mb-12">
          From a single repo to a multi-repo system, with the agent one click away.
        </SectionHeading>
        <ScreenGallery
          id="app-screens"
          screens={appScreens}
          aspect="mac"
          chrome="mac"
          note="fixture repos · mock agent · sample numbers"
        />
      </Section>

      <Section id="features">
        <SectionHeading eyebrow="What's inside" title="Code, product and cloud." accent="On one map." className="mb-12" />
        <FeatureGrid features={appFeatures} columns={3} />
      </Section>

      <Ecosystem />
      <LocalFirst />
      <Download />
      <CrossLink />
    </>
  );
}
