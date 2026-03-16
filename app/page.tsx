import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { PlatformSection } from "@/components/sections/PlatformSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AlphaTech — Intelligent Digital Solutions",
  description:
    "Modern digital technology platform focused on intelligent digital solutions, automation systems, and modern web platforms.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <PlatformSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
