import type { Metadata } from "next";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore AlphaTech projects — a portfolio of high-quality digital solutions.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
