import type { Metadata } from "next";
import { ProjectDetailClient } from "./ProjectDetailClient";

export const metadata: Metadata = {
  title: "Project | AlphaTech",
  description: "Project case study by AlphaTech Digital Solutions.",
};

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  return <ProjectDetailClient id={params.id} />;
}
