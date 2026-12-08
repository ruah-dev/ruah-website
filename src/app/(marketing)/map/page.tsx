import type { Metadata } from "next";
import { MapPage } from "@/components/map/map-page";

const title = "ruah map for Claude Code";
const description =
  "Type /ruah:map and a map of your code and cloud opens above the Claude Code prompt. Then Claude explains it.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/map/map.png"] },
};

export default function Page() {
  return <MapPage />;
}
