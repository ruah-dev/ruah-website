"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, GithubLogo, ShieldCheck } from "@phosphor-icons/react";
import { Section } from "@/components/shared/section";
import { ScreenGallery } from "@/components/shared/screen-gallery";
import { FeatureGrid, Marquee, SectionHeading, btnGhost, btnPrimary } from "@/components/shared/product";
import { DemoVideo } from "@/components/map/demo-video";
import { PluginInstall } from "@/components/map/plugin-install";
import { mapCommands, mapFeatures, mapLinks, mapScreens, mapStack } from "@/config/map";

const EASE = [0.22, 1, 0.36, 1] as const;

const SENDS = [
  "Never opens .env files, credentials, *.tfstate or private keys.",
  "Runs only the bundled python3 scanner, writing to <repo>/.ruah/.",
  "Live mode asks which account first, then uses list/describe calls only.",
  "No telemetry, no external API calls of its own.",
];

function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-surface-3 bg-surface-1/60 px-3 py-1.5 backdrop-blur">
              <span className="rounded-full bg-ruah-400/15 px-1.5 py-px font-mono text-[10px] uppercase tracking-[0.12em] text-ruah-300">
                v1.0
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-warm-300">
                Claude Code plugin + mod
              </span>
            </div>
            <h1 className="mt-5 text-display text-[2.5rem] leading-[1.05] sm:text-5xl md:text-6xl">
              What does this system{" "}
              <span className="italic text-ruah-400">actually</span> look like?
            </h1>
            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-warm-300">
              Type <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-warm-100">/ruah:map</code>{" "}
              and a map of your code and cloud opens above the prompt. Then
              Claude explains what each part does, how requests flow and where
              the risks are.
            </p>
            <PluginInstall className="mt-8" layoutScope="map-hero" />
          </motion.div>

          <motion.div
            className="relative"
            initial={reduced ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          >
            <div className="absolute inset-0 -m-10 rounded-[50%] bg-ruah-400/[0.08] blur-[100px]" aria-hidden />
            <DemoVideo className="relative" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CommandsAndPrivacy() {
  const reduced = useReducedMotion();
  return (
    <Section>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading eyebrow="Commands" title="Six you'll use." accent="The rest are in the docs." className="mb-8" />
          <dl className="divide-y divide-surface-3 border-y border-surface-3">
            {mapCommands.map((c, i) => (
              <motion.div
                key={c.cmd}
                initial={reduced ? undefined : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6"
              >
                <dt className="font-mono text-[13px] text-ruah-300">{c.cmd}</dt>
                <dd className="text-sm text-warm-400">{c.does}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <motion.aside
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="self-end rounded-[var(--r-md)] border border-surface-3 bg-surface-1 p-8"
        >
          <ShieldCheck size={22} className="text-sage-400" />
          <h3 className="mt-4 text-display text-3xl text-warm-100">
            Your code stays <span className="italic">on your machine.</span>
          </h3>
          <ul className="mt-5 space-y-3">
            {SENDS.map((s) => (
              <li key={s} className="flex gap-3 text-sm leading-relaxed text-warm-400">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sage-400" aria-hidden />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-5 text-[13px]">
            <Link href={mapLinks.privacy} className="text-warm-300 underline decoration-surface-4 underline-offset-4 hover:text-warm-100">
              Privacy
            </Link>
            <Link href={mapLinks.terms} className="text-warm-300 underline decoration-surface-4 underline-offset-4 hover:text-warm-100">
              Terms
            </Link>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}

function Install() {
  return (
    <Section id="install" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-10 rounded-[var(--r-md)] border border-surface-3 bg-surface-1 p-8 md:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <h2 className="text-display text-4xl">
            Map your repo <span className="italic text-ruah-400">in a minute.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-warm-400">
            Needs python3 3.9+. The in-app map needs Claude Code 2.1.287 or later.
            On claude.ai and in Cowork the skill shows the map as an Artifact.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={mapLinks.docs} className={btnPrimary}>
              Read the docs
              <ArrowRight size={13} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a href={mapLinks.release} target="_blank" rel="noopener noreferrer" className={btnGhost}>
              <GithubLogo size={15} weight="fill" />
              Launch video &amp; release
            </a>
          </div>
        </div>
        <PluginInstall layoutScope="map-install" className="lg:justify-self-end" />
      </div>
    </Section>
  );
}

function CrossLink() {
  return (
    <Section className="pt-0 md:pt-0">
      <Link
        href="/app"
        className="group flex flex-col gap-4 border-t border-surface-3 pt-10 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-warm-600">Want more than a map?</p>
          <p className="mt-2 text-display text-3xl text-warm-200 transition-colors duration-500 group-hover:text-ruah-400">
            The Ruah desktop app lets agents work on it.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-sm text-warm-400 transition-colors group-hover:text-warm-100">
          See the Mac app
          <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </Section>
  );
}

export function MapPage() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <Marquee items={mapStack} className="border-y border-surface-3 py-5" />
      </div>

      <Section id="tour">
        <SectionHeading eyebrow="The tour" title="Code and cloud," accent="one map." className="mb-12">
          Scanned in about a second. Explained by Claude when you ask.
        </SectionHeading>
        <ScreenGallery id="map-screens" screens={mapScreens} note="real repo, names anonymized" />
      </Section>

      <Section id="features">
        <SectionHeading eyebrow="What you get" title="Built for the moment" accent="you open a new repo." className="mb-12" />
        <FeatureGrid features={mapFeatures} />
      </Section>

      <CommandsAndPrivacy />
      <Install />
      <CrossLink />
    </>
  );
}
