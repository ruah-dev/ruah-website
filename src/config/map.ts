/**
 * Content for ruah map, the Claude Code plugin.
 * Shared by the landing spotlight and the /map product page.
 * Source of truth for behavior: content/docs/map/index.mdx.
 */

import type { Screen } from "@/components/shared/screen-gallery";

export const mapLinks = {
  repo: "https://github.com/ruah-dev/ruah-map",
  release: "https://github.com/ruah-dev/ruah-map/releases/tag/v1.0.0",
  issues: "https://github.com/ruah-dev/ruah-map/issues",
  docs: "/docs/map",
  privacy: "/docs/map/privacy",
  terms: "/docs/map/terms",
} as const;

export const mapInstall = {
  claude: ["/plugin marketplace add ruah-dev/ruah-map", "/plugin install ruah@ruah"],
  shell: [
    "claude plugin marketplace add ruah-dev/ruah-map",
    "claude plugin install ruah@ruah",
  ],
} as const;

export const mapScreens: Screen[] = [
  {
    id: "overview",
    label: "Overview",
    title: "The whole system, above the prompt",
    body: "External services, code, infrastructure and CI on one map. 76 code, 27 infra and 7 external nodes from one scan in under a second.",
    src: "/map/map.png",
    alt: "The ruah map in a band above the Claude Code prompt, showing external services, code packages, infrastructure and CI columns",
  },
  {
    id: "flow",
    label: "Flows",
    title: "Trace a request end to end",
    body: "/ruah:map deep has Claude trace the main flows, like checkout, sign-in and deploy, and lists each step next to the map.",
    src: "/map/flow.png",
    alt: "A traced flow highlighted on the map with its steps listed",
  },
  {
    id: "panel",
    label: "Side panel",
    title: "Dock it beside the chat",
    body: "Move the map to a side panel for the full layout, the summary and Claude's insights. ruah remembers where you left it.",
    src: "/map/panel.png",
    alt: "The ruah map docked in a side panel next to the Claude Code chat",
  },
  {
    id: "command",
    label: "Instant",
    title: "No model call for the map",
    body: "/ruah draws the map straight from the bundled scanner. Claude only steps in when you ask for an analysis.",
    src: "/map/command.png",
    alt: "The map drawn directly above the Claude Code command input",
  },
];

export interface MapFeature {
  kicker: string;
  title: string;
  body: string;
}

export const mapFeatures: MapFeature[] = [
  {
    kicker: "One command",
    title: "Scans locally in about a second.",
    body: "/ruah:map reads package manifests, import graphs, IaC and CI configs with a Python standard-library scanner. Nothing leaves your machine.",
  },
  {
    kicker: "Code + cloud",
    title: "Both halves on one map.",
    body: "Packages, modules and imports next to Terraform, Kubernetes, Compose, Cloudflare, Vercel, Netlify, Fly, Railway, Render, Firebase, Supabase and CI/CD.",
  },
  {
    kicker: "Focus",
    title: "Pick a component and see what it touches.",
    body: "Everything unrelated dims. The focused component's description, written by Claude, shows next to it.",
  },
  {
    kicker: "Drift, read-only",
    title: "Declared vs. deployed.",
    body: "/ruah:map live aws (or gcp, azure, k8s) compares the repo with what is actually running, using list and describe calls only, and asks before each one.",
  },
];

export const mapCommands: { cmd: string; does: string }[] = [
  { cmd: "/ruah:map", does: "Scan, explain, show the map" },
  { cmd: "/ruah:map deep", does: "Descriptions, code-to-infra links, flows, risks" },
  { cmd: "/ruah:map live aws", does: "Read-only cloud discovery and drift" },
  { cmd: "/ruah:map md", does: "Write a Mermaid ARCHITECTURE.md" },
  { cmd: "/ruah", does: "Instant map from the mod, no model call" },
  { cmd: "/ruah side", does: "Dock the map in the side panel" },
];

export const mapStack = [
  "Next.js",
  "NestJS",
  "Terraform",
  "Kubernetes",
  "Helm",
  "Compose",
  "Cloudflare",
  "Vercel",
  "Netlify",
  "Fly.io",
  "Railway",
  "Render",
  "Firebase",
  "Supabase",
  "Prisma",
  "GitHub Actions",
  "GitLab CI",
  "Stripe",
  "Postgres",
  "Redis",
  "Kafka",
  "Sentry",
];
