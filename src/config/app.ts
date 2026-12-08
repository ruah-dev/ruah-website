/**
 * Content for Ruah, the macOS desktop app.
 * Source of truth for behavior: github.com/ruah-dev/ruah-app README.
 */

import type { Screen } from "@/components/shared/screen-gallery";

export const appLinks = {
  repo: "https://github.com/ruah-dev/ruah-app",
  releases: "https://github.com/ruah-dev/ruah-app/releases",
  changelog: "https://github.com/ruah-dev/ruah-app/blob/main/CHANGELOG.md",
  security: "https://github.com/ruah-dev/ruah-app/blob/main/SECURITY.md",
} as const;

export const appVersion = "0.0.1-alpha";

export const appScreens: Screen[] = [
  {
    id: "map",
    label: "Map",
    title: "A living map of the codebase",
    body: "Services, infrastructure as code and data in lanes. Select the Kubernetes overlay and see what it runs and deploys. Drill down to files and symbols.",
    src: "/app/map-iac.webp",
    alt: "The Ruah map in the Standard layout: services, infrastructure as code and data in lanes, with a Kubernetes overlay selected",
  },
  {
    id: "home",
    label: "Home",
    title: "Every project, sorted by what needs you",
    body: "A permission to answer, a finished turn, uncommitted work. Allow an edit straight from the card and keep going.",
    src: "/app/home.webp",
    alt: "Home: five project cards sorted by what needs attention, one waiting for a permission",
  },
  {
    id: "advanced",
    label: "Details",
    title: "Click an element, ask about it",
    body: "The Advanced layout keeps projects and chats in the sidebar. Pick an element and the agent gets it as context: files, links, issues, tasks.",
    src: "/app/advanced.webp",
    alt: "The Advanced layout: projects and chats in the sidebar, a multi-repo map and an element's details",
  },
  {
    id: "launcher",
    label: "⌘K",
    title: "Jump anywhere with ⌘K",
    body: "Projects, chats, map elements, cloud resources and actions in one launcher. Press Tab to hand the query to the agent.",
    src: "/app/launcher.webp",
    alt: "The command launcher with items that need attention, recent chats and projects",
  },
  {
    id: "new",
    label: "New project",
    title: "A new project in a minute",
    body: "⇧⌘N picks an offline template, writes the map, runs git init and a first commit, and can create the GitHub repo too.",
    src: "/app/new-project.webp",
    alt: "The new project wizard, choosing a starting template",
  },
  {
    id: "usage",
    label: "Usage",
    title: "Know your limits before you hit them",
    body: "Tokens and estimated cost per agent over time, plus each plan's limits for Claude, Cursor, Kiro, Grok and OpenCode. Sample numbers shown.",
    src: "/app/usage-limits.webp",
    alt: "Usage and limits cards per agent, with sample numbers",
  },
];

export const appAgents = ["Claude Code", "Cursor Agent", "Grok Build", "Kiro CLI", "OpenCode"];

export const appClouds = [
  "AWS",
  "Google Cloud",
  "Azure",
  "Cloudflare",
  "Vercel",
  "Supabase",
  "Kubernetes",
  "DigitalOcean",
  "Railway",
  "Fly.io",
  "Netlify",
  "Hetzner",
];

export interface AppFeature {
  kicker: string;
  title: string;
  body: string;
}

export const appFeatures: AppFeature[] = [
  {
    kicker: "Agents, switchable",
    title: "Your agent edits the code and the map.",
    body: "Claude Code is bundled. Cursor Agent, Grok, Kiro and OpenCode connect over the Agent Client Protocol. Switch agent or model without a restart, and approve edits from permission cards.",
  },
  {
    kicker: "Journeys",
    title: "The product side, next to the code.",
    body: "Personas, screens read from your routes, and customer journeys with the why behind each step and the code that serves it. Agents are told never to invent the why.",
  },
  {
    kicker: "Cloud, live",
    title: "What runs where, and whether it's healthy.",
    body: "Read-only through the CLIs you already use: which resources belong to this project, why, and their state right now.",
  },
  {
    kicker: "Preview + terminal",
    title: "Run it next to the agent.",
    body: "Ruah finds how to start the dev server, shows the page beside the chat with hot reload, and offers Ask agent to fix when it crashes.",
  },
  {
    kicker: "Several projects",
    title: "Agents keep working while you switch.",
    body: "Activity feed, unread badges and notifications. Pin projects to ⌘1 to ⌘9 and group them so clients stay apart from the day job.",
  },
  {
    kicker: "Branches",
    title: "The map follows your branch.",
    body: "Switch branches from the top bar and Ruah tells you what changed: +3 elements, −1.",
  },
];

export const appInstallSteps = [
  {
    title: "Download",
    body: "Grab Ruah-<version>-arm64.dmg from GitHub Releases. Check it with the SHA256SUMS.txt from the same release.",
  },
  {
    title: "Drag to Applications",
    body: "Open the .dmg and drop Ruah into Applications. Builds are ad-hoc signed, so the first launch needs Privacy & Security → Open Anyway.",
  },
  {
    title: "Open a repo",
    body: "ruah app ~/code/api, or drop a folder on the Dock icon. Claude Code is bundled and uses your existing Claude login.",
  },
];
