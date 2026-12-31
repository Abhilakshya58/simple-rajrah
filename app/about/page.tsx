
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import AboutContent from "@/components/about/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Simple Rajrah's academic work, research and teaching.",
};

async function getAboutContent() {
  "use cache";

  cacheLife("minutes");

  const filePath = path.join(
    process.cwd(),
    "content",
    "about",
    "about-me.md"
  );

  return await readFile(filePath, "utf8");
}

export default async function AboutPage() {
  const content = await getAboutContent();

  return <AboutContent content={content} />;
}
