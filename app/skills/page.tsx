import type { Metadata } from "next";
import { SkillsView } from "@/components/skills-view";

export const metadata: Metadata = {
  title: "Skills & Resume — Misaq Babakhani",
  description:
    "Technical skills, fullstack capabilities, and 7+ years of software engineering experience of Misaq Babakhani.",
};

export default function SkillsPage() {
  return <SkillsView />;
}
