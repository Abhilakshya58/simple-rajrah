
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";

import TeachingBanner from "@/components/teaching/teaching-banner";
import TeachingContent from "@/components/teaching/teaching-content";

export const metadata: Metadata = {
  title: "Teaching",
  description:
    "Teaching experience in political philosophy, feminist theory and political protest by Simple Rajrah.",
};

async function getTeachingContent() {
  "use cache";

  cacheLife("minutes");

  const filePath = path.join(
    process.cwd(),
    "content",
    "teaching",
    "teaching.md"
  );

  const markdown = await readFile(filePath, "utf8");

  // Remove YAML frontmatter before rendering.
  return markdown.replace(/^---\s*[\s\S]*?\s*---\s*/, "").trim();
}

export default async function TeachingPage() {
  const content = await getTeachingContent();

  return (
    <>
      <TeachingBanner />
      <TeachingContent content={content} />
    </>
  );
}
