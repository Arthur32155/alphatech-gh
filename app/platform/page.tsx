import type { Metadata } from "next";
import { PlatformClient } from "./PlatformClient";

export const metadata: Metadata = {
  title: "Platform",
  description: "Explore the AlphaTech technology platform — built for scale, speed, and intelligence.",
};

export default function PlatformPage() {
  return <PlatformClient />;
}
