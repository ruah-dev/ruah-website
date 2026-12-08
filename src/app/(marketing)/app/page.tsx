import type { Metadata } from "next";
import { AppPage } from "@/components/app/app-page";

const title = "Ruah for Mac";
const description =
  "A local-first macOS app that maps any codebase into a living architecture and lets Claude Code, Cursor, Grok, Kiro and OpenCode work on it.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/app/advanced.webp"] },
};

export default function Page() {
  return <AppPage />;
}
