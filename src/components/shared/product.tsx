"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Eyebrow + serif headline + lede, revealed once on scroll. */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: EASE }}
      className={cn("max-w-2xl", className)}
    >
      <p className="text-sm font-medium uppercase tracking-[0.15em] text-warm-500">{eyebrow}</p>
      <h2 className="mt-4 text-display text-4xl md:text-5xl">
        {title}
        {accent && (
          <>
            {" "}
            <span className="italic text-ruah-400">{accent}</span>
          </>
        )}
      </h2>
      {children && <div className="mt-4 leading-relaxed text-warm-400">{children}</div>}
    </motion.div>
  );
}

/** A screenshot inside a macOS-style window. */
export function MacWindow({
  src,
  alt,
  title,
  className,
  priority,
  aspect = "mac",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
  priority?: boolean;
  /** "mac" is 16:10 (desktop app shots); "video" is 16:9 (plugin shots). */
  aspect?: "mac" | "video";
  sizes?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[var(--r-md)] border border-surface-3 bg-surface-1",
        "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)]",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-surface-3 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
          <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
          <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
        </div>
        <span className="font-mono text-[11px] text-warm-500">{title}</span>
      </div>
      <div className={cn("relative", aspect === "mac" ? "aspect-[16/10]" : "aspect-video")}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}

/** Endless horizontal band of names. Static, wrapped list with reduced motion. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <ul className={cn("flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-warm-500", className)}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    );
  }

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((i) => (
        <li key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.12em] text-warm-500">
          {i}
          <span className="h-1 w-1 rounded-full bg-surface-4" aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: items.length * 2.4, ease: "linear", repeat: Infinity }}
      >
        {row(false)}
        {row(true)}
      </motion.div>
    </div>
  );
}

/** Features as an editorial grid separated by hairlines, not boxed cards. */
export function FeatureGrid({
  features,
  columns = 2,
}: {
  features: { kicker: string; title: string; body: string }[];
  columns?: 2 | 3;
}) {
  const reduced = useReducedMotion();
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-x-12 border-t border-surface-3 md:grid-cols-2",
        columns === 3 && "lg:grid-cols-3"
      )}
    >
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: Math.min(i * 0.06, 0.3), ease: EASE }}
          className="border-b border-surface-3 py-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ruah-400">{f.kicker}</p>
          <h3 className="mt-3 text-display text-2xl leading-tight text-warm-100">{f.title}</h3>
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-warm-400">{f.body}</p>
        </motion.div>
      ))}
    </div>
  );
}

export const btnPrimary =
  "group inline-flex items-center justify-center gap-3 rounded-full bg-warm-50 px-6 py-3.5 text-sm font-medium text-surface-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400";

export const btnGhost =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-surface-3 px-6 py-3.5 text-sm font-medium text-warm-200 transition-all duration-500 hover:border-warm-600 hover:text-warm-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400";
