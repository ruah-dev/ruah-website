"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/**
 * The ruah map demo, framed as a Claude Code window.
 * Autoplays muted while on screen; pauses offscreen. With reduced motion
 * it never autoplays and shows the poster until the viewer presses play.
 */
export function DemoVideo({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced || userPaused) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduced, userPaused]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--r-md)] border border-surface-3 bg-surface-1",
        "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-surface-3 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
          <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
          <span className="h-2.5 w-2.5 rounded-full bg-surface-4" />
        </div>
        <span className="font-mono text-[11px] text-warm-500">
          claude &mdash; /ruah:map
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-warm-500">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              playing ? "bg-ruah-400" : "bg-warm-600"
            )}
          />
          {playing ? "Live demo" : "Paused"}
        </span>
      </div>

      <div className="group relative aspect-video">
        <video
          ref={ref}
          className="h-full w-full object-cover"
          src="/map/demo.mp4"
          poster="/map/demo-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="ruah map demo: scanning a repo and exploring its architecture inside Claude Code"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause demo" : "Play demo"}
          className={cn(
            "absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full",
            "border border-white/10 bg-surface-0/70 text-warm-100 backdrop-blur",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300",
            "hover:bg-surface-0/90 active:scale-[0.96]",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruah-400",
            playing && "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
          )}
        >
          {playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
        </button>
      </div>
    </div>
  );
}
