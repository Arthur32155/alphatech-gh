"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/sections/CTASection";

const projectData: Record<string, any> = {
  xentage: {
    title: "Xentage Digital Agency", category: "Agency Platform", year: "2024",
    client: "Xentage (Internal)", duration: "6 weeks",
    desc: "A full-featured digital agency platform featuring animated UI, multi-page architecture, and a working contact form.",
    problem: "Xentage needed a professional online presence that doubled as a client-facing portal showcasing services while allowing clients to initiate projects.",
    solution: "Built a modern Next.js agency site with glassmorphism UI, animated components, multi-page structure, and a fully working contact form connected via Formspree.",
    results: ["Live and accessible at xentage.com", "Contact form fully functional with email delivery", "Mobile-responsive across all devices", "Deployed on Vercel with custom domain"],
    tech: ["Next.js 14", "TypeScript", "TailwindCSS", "Framer Motion", "Formspree"],
    url: "https://xentage.vercel.app", accent: "cyan",
  },
  stanthony: {
    title: "St. Anthony Catholic Church", category: "Church Website", year: "2024",
    client: "St. Anthony Catholic Church", duration: "3 weeks",
    desc: "A modern mobile-friendly website for St. Anthony Catholic Church featuring mass schedules, ministries, giving portal, and contact information.",
    problem: "The church had no digital presence, making it difficult for members and visitors to find mass times, ministry information, or contact the parish.",
    solution: "Designed and built a welcoming React-based website with dedicated pages for each ministry, an online giving section, and a contact form.",
    results: ["Church now has a professional online presence", "Mass schedules and ministries clearly listed", "Online giving page with clear instructions", "Fully mobile-responsive for all parishioners"],
    tech: ["React", "TailwindCSS", "Framer Motion", "Vercel"],
    url: "https://st-anthony-church.vercel.app", accent: "gold",
  },
  alphatech: {
    title: "AlphaTech Corporate Site", category: "Corporate Website", year: "2025",
    client: "AlphaTech Digital Solutions", duration: "4 weeks",
    desc: "A high-performance corporate site with canvas particle animations, glassmorphism design system, and a dark futuristic aesthetic across 6 pages.",
    problem: "AlphaTech needed a flagship website that matched the quality of their work and would immediately signal professionalism to potential clients.",
    solution: "Built a Next.js site with custom canvas particle animations, glassmorphism design, animated navigation, tech stack marquee, and fully responsive layout.",
    results: ["Premium dark tech aesthetic that stands out", "Canvas particle hero section with live animations", "6 fully built pages with consistent design system", "Deployed on Vercel and accessible worldwide"],
    tech: ["Next.js 14", "TypeScript", "TailwindCSS", "Framer Motion", "Vercel"],
    url: "https://alphatech-gh.vercel.app", accent: "cyan",
  },
  goldcoast: {
    title: "GoldCoast Properties", category: "Real Estate Platform", year: "2024",
    client: "GoldCoast Properties Ltd.", duration: "5 weeks",
    desc: "A modern real estate listing platform for a leading Ghanaian property firm with advanced search, agent profiles, and mortgage calculators.",
    problem: "GoldCoast Properties relied on social media with no central platform where clients could browse listings, filter by price, or book viewings.",
    solution: "Built a full real estate web platform with advanced filtering, interactive property cards, image galleries, agent contact forms, and a mortgage calculator.",
    results: ["Property enquiries increased by 70% in first month", "Average session duration of 4+ minutes", "Over 200 property listings managed", "Agent dashboard for listing management"],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Supabase", "PostgreSQL", "Cloudinary"],
    accent: "gold",
  },
  accraEats: {
    title: "Accra Eats", category: "Food Delivery App", year: "2024",
    client: "Accra Eats Startup", duration: "8 weeks",
    desc: "A food ordering web app connecting Accra residents with local restaurants featuring Mobile Money payments and real-time order tracking.",
    problem: "Local Accra restaurants lacked a unified platform. Existing solutions were not tailored to Ghana market, particularly around Mobile Money payments.",
    solution: "Built a full-stack food delivery app with restaurant onboarding, menu management, Mobile Money integration, and real-time order tracking.",
    results: ["30+ restaurants onboarded at launch", "Mobile Money (MTN and Vodafone) fully integrated", "Average order completion time under 45 minutes", "Customer re-order rate of 65% within 30 days"],
    tech: ["Next.js", "Node.js", "MongoDB", "Socket.io", "Paystack", "Google Maps API"],
    accent: "cyan",
  },
  swiftpay: {
    title: "SwiftPay Ghana", category: "Fintech Landing Page", year: "2023",
    client: "SwiftPay Financial Services", duration: "2 weeks",
    desc: "A high-converting landing page for a Ghanaian fintech startup offering instant transfers, bill payments, and business payroll.",
    problem: "SwiftPay had a working product but their site looked untrustworthy and failed to clearly communicate the value proposition to customers.",
    solution: "Redesigned the landing page with a clear hero, trust signals, feature breakdowns, pricing tiers, and an animated onboarding flow optimised for conversion.",
    results: ["Sign-up conversion rate improved by 3x", "Bounce rate dropped from 74% to 28%", "App store referrals increased by 150%", "Investor pitch deck redesigned alongside the site"],
    tech: ["Next.js", "TailwindCSS", "Framer Motion", "Vercel", "Google Analytics"],
    accent: "gold",
  },
};

export function ProjectDetailClient({ id }: { id: string }) {
  const proj = projectData[id];
  if (!proj) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-3xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-brand-cyan hover:underline">Back to Projects</Link>
        </div>
      </div>
    );
  }
  return (
    <>
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-40" />
        <div className={`orb w-[500px] h-[400px] ${proj.accent === "cyan" ? "bg-brand-cyan/8" : "bg-brand-gold/8"} top-0 right-0`} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link href="/projects" className="inline-flex items-center gap-2 text-brand-muted hover:text-white transition-colors mb-8 text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className={`tag-badge px-3 py-1 rounded-full text-[11px] ${proj.accent === "cyan" ? "text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/25" : "text-brand-gold bg-brand-gold/10 border border-brand-gold/25"}`}>{proj.category}</span>
              <span className="tag-badge text-brand-muted border border-brand-border px-3 py-1 rounded-full text-[11px]">{proj.year}</span>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-800 text-white leading-none mb-6" style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}>{proj.title}</h1>
            <p className="text-brand-muted text-xl max-w-2xl leading-relaxed">{proj.desc}</p>
          </motion.div>
        </div>
      </section>
      <section className="py-16 pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[{ label: "Client", value: proj.client }, { label: "Year", value: proj.year }, { label: "Duration", value: proj.duration }, { label: "Category", value: proj.category }].map((item) => (
              <div key={item.label} className="glass border border-brand-border rounded-2xl p-5">
                <p className="tag-badge text-brand-muted text-[10px] mb-1">{item.label.toUpperCase()}</p>
                <p className="text-white font-medium text-sm">{item.value}</p>
              </div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`w-full h-72 rounded-3xl flex items-center justify-center mb-16 relative overflow-hidden ${proj.accent === "cyan" ? "bg-brand-cyan/5 border border-brand-cyan/20" : "bg-brand-gold/5 border border-brand-gold/20"}`}>
            <div className={`orb w-64 h-64 ${proj.accent === "cyan" ? "bg-brand-cyan/15" : "bg-brand-gold/15"}`} />
            <div className={`relative z-10 text-9xl font-800 ${proj.accent === "cyan" ? "text-brand-cyan/20" : "text-brand-gold/20"}`} style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}>{proj.title.split(" ").map((w: string) => w[0]).join("")}</div>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {[{ label: "The Problem", content: proj.problem }, { label: "Our Solution", content: proj.solution }].map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass border border-brand-border rounded-2xl p-8">
                <span className="tag-badge text-brand-cyan text-[10px] block mb-3">// {item.label.toUpperCase()}</span>
                <p className="text-brand-muted leading-relaxed">{item.content}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass border border-brand-border rounded-2xl p-8 mb-16">
            <span className="tag-badge text-brand-cyan text-[10px] block mb-6">// RESULTS AND OUTCOMES</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {proj.results.map((result: string, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${proj.accent === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`} />
                  <p className="text-brand-muted text-sm leading-relaxed">{result}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <span className="tag-badge text-brand-cyan text-[10px] block mb-4">// TECH STACK</span>
            <div className="flex flex-wrap gap-3">
              {proj.tech.map((t: string) => (
                <span key={t} className="text-sm text-brand-muted border border-brand-border rounded-lg px-4 py-2" style={{ fontFamily: "var(--font-jetbrains)" }}>{t}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap gap-4">
            {proj.url && (
              <a href={proj.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 btn-shimmer text-brand-navy font-600 px-6 py-3 rounded-xl text-sm" style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}>
                View Live Site <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <Link href="/contact" className="inline-flex items-center gap-2 glass border border-brand-border hover:border-brand-cyan/30 text-white px-6 py-3 rounded-xl text-sm transition-all">
              Start a Similar Project <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
