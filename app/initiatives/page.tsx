
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";

import InitiativesBanner from "@/components/initiatives/initiatives-banner";
import InitiativesContent from "@/components/initiatives/initiatives-content";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Academic initiatives, collaborative research, publishing and collective engagement by Simple Rajrah.",
};

async function getInitiativesContent() {
  "use cache";

  cacheLife("minutes");

  const filePath = path.join(
    process.cwd(),
    "content",
    "initiatives",
    "initiatives.md"
  );

  const markdown = await readFile(filePath, "utf8");

  return markdown
    .replace(/^\uFEFF/, "")
    .replace(/^---\r?\n[\s\S]*?\r?\n---\s*/, "")
    .trim();
}

export default async function InitiativesPage() {
  const content = await getInitiativesContent();

  return (
    <>
      <InitiativesBanner />
      <InitiativesContent content={content} />
    </>
  );
}
