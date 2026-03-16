import type { Metadata } from "next";
import { AboutHero } from "./AboutHero";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about AlphaTech, founded by Mr. Isaac Arthur Fenyi — a modern digital technology platform.",
};

export default function AboutPage() {
  return <AboutHero />;
}
