import { Hero } from "@/components/landing/hero";
import { AppSpotlight } from "@/components/landing/app-spotlight";
import { ToolCards } from "@/components/landing/tool-cards";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Roadmap } from "@/components/landing/roadmap";
import { InstallCTA } from "@/components/landing/install-cta";

/**
 * Landing page — 6 sections.
 *
 * 1. Hero          — headline + product stage (desktop app / plugin / CLI)
 * 2. AppSpotlight  — Ruah for macOS, the desktop app (→ /app)
 * 3. ToolCards     — the shipping tools
 * 4. HowItWorks    — 3 steps + live terminal demo
 * 5. Roadmap       — upcoming ecosystem products (in-dev + coming soon)
 * 6. InstallCTA    — single-command install + quickstart link
 *
 * ruah map (the Claude Code plugin) lives on /map only; the hero stage links to it.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AppSpotlight />
      <ToolCards />
      <HowItWorks />
      <Roadmap />
      <InstallCTA />
    </>
  );
}
