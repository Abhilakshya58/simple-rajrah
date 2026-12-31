
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";

import ResearchBanner from "@/components/research/research-banner";
import ResearchContent from "@/components/research/research-content";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Publications, presentations and academic talks by Simple Rajrah.",
};

async function getResearchContent() {
  "use cache";

  cacheLife("minutes");

  const filePath = path.join(
    process.cwd(),
    "content",
    "research",
    "research.md"
  );

  const markdown = await readFile(filePath, "utf8");

  return markdown.trim();
}

export default async function ResearchPage() {
  const content = await getResearchContent();

  return (
    <>
      <ResearchBanner />
      <ResearchContent content={content} />
    </>
  );
}
