
import type { Metadata } from "next";
import ResumeContent from "@/components/resume/resume-content";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Academic curriculum vitae, education, research and professional experience of Simple Rajrah.",
};

export default function ResumePage() {
  return <ResumeContent />;
}
