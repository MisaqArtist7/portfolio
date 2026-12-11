import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects-view";

export const metadata: Metadata = {
  title: "All Projects — Misaq Babakhani",
  description:
    "Explore the complete portfolio of international B2B platforms, SaaS systems, e-commerce stores, and web applications built by Misaq Babakhani.",
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
