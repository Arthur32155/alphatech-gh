import type { Metadata } from "next";
import { ServicesClient } from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore AlphaTech services — web development, automation, design, and digital strategy.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
