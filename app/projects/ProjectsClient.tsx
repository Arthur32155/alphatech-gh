"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import Link from "next/link";

const projects = [
  { id: "xentage", title: "Xentage Digital Agency", category: "Agency Platform", year: "2024", desc: "A full-featured digital agency platform featuring animated UI, multi-page architecture, and a working contact form.", tech: ["Next.js 14", "TypeScript", "TailwindCSS", "Framer Motion"], url: "https://xentage.vercel.app", highlight: true, accent: "cyan" },
  { id: "stanthony", title: "St. Anthony Catholic Church", category: "Church Website", year: "2024", desc: "A warm church website with mass schedules, ministries, online giving, and contact information.", tech: ["React", "TailwindCSS", "Framer Motion", "Vercel"], url: "https://st-anthony-church.vercel.app", accent: "gold" },
  { id: "alphatech", title: "AlphaTech Corporate Site", category: "Corporate Website", year: "2025", desc: "A high-performance corporate site with canvas particle animations and glassmorphism design across 6 pages.", tech: ["Next.js 14", "TypeScript", "TailwindCSS", "Framer Motion"], url: "https://alphatech-gh.vercel.app", accent: "cyan" },
  { id: "goldcoast", title: "GoldCoast Properties", category: "Real Estate Platform", year: "2024", desc: "A modern property listing platform for a Ghanaian real estate firm with advanced search and mortgage calculator.", tech: ["Next.js", "Supabase", "PostgreSQL", "Cloudinary"], accent: "gold" },
  { id: "accraEats", title: "Accra Eats", category: "Food Delivery App", year: "2024", desc: "A food ordering web app connecting Accra residents with local restaurants with Mobile Money payments.", tech: ["Next.js", "Node.js", "MongoDB", "Paystack"], accent: "cyan" },
  { id: "swiftpay", title: "SwiftPay Ghana", category: "Fintech Landing Page", year: "2023", desc: "A high-converting landing page for a Ghanaian fintech startup that tripled sign-up conversion rates.", tech: ["Next.js", "TailwindCSS", "Framer Motion", "Vercel"], accent: "gold" },
];

export function ProjectsClient() {
  return (
    <>
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-50" />
        <div className="orb w-[500px] h-[400px] bg-brand-gold/6 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="tag-badge text-brand-cyan mb-4 block">// Our Portfolio</span>
            <h1 className="font-display text-5xl lg:text-7xl font-800 text-white leading-none mb-6" style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}>
              Work That<br /><span className="text-gradient-gold">Speaks for Itself</span>
            </h1>
            <p className="text-brand-muted text-xl max-w-xl leading-relaxed">A curated selection of projects that demonstrate our range, depth, and commitment to exceptional delivery.</p>
          </motion.div>
        </div>
      </section>
      <section className="py-10 pb-28">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {projects.filter((p) => p.highlight).map((proj) => (
            <motion.div key={proj.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative glass border border-brand-cyan/25 rounded-3xl overflow-hidden">
              <div className="orb w-96 h-96 bg-brand-cyan/10 top-0 right-0" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="h-64 lg:h-auto bg-brand-cyan/5 flex items-center justify-center relative overflow-hidden p-12">
                  <div className="orb w-48 h-48 bg-brand-cyan/20" />
                  <div className="relative z-10 text-8xl font-800 text-brand-cyan/15" style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}>{proj.title.split(" ").map((w: string) => w[0]).join("")}</div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="tag-badge text-brand-cyan bg-brand-cyan/15 border border-brand-cyan/25 px-2.5 py-1 rounded-md text-[10px]">{proj.category}</span>
                    <span className="tag-badge text-brand-muted border border-brand-border px-2.5 py-1 rounded-md text-[10px]">{proj.year}</span>
                  </div>
                  <span className="absolute top-2 right-3 tag-badge text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 px-2 py-0.5 rounded text-[10px]">Featured</span>
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <h2 className="text-white font-700 text-3xl mb-4" style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}>{proj.title}</h2>
                  <p className="text-brand-muted leading-relaxed mb-6">{proj.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-8">{proj.tech.map((t: string) => (<span key={t} className="text-xs text-brand-muted border border-brand-border rounded-md px-2.5 py-1" style={{ fontFamily: "var(--font-jetbrains)" }}>{t}</span>))}</div>
                  <div className="flex flex-wrap gap-3">
                    {proj.url && (<a href={proj.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 btn-shimmer text-brand-navy font-600 px-6 py-3 rounded-xl text-sm" style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}>View Live Site <ExternalLink className="w-3.5 h-3.5" /></a>)}
                    <Link href={`/projects/${proj.id}`} className="inline-flex items-center gap-2 glass border border-brand-border hover:border-brand-cyan/30 text-white px-6 py-3 rounded-xl text-sm transition-all">Case Study <ArrowRight className="w-3.5 h-3.5" /></Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {projects.filter((p) => !p.highlight).map((proj, i) => (
              <motion.div key={proj.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group glass border border-brand-border rounded-2xl overflow-hidden hover:border-brand-cyan/25 transition-all duration-300">
                <div className={`h-40 flex items-center justify-center relative overflow-hidden ${proj.accent === "cyan" ? "bg-brand-cyan/5" : "bg-brand-gold/5"}`}>
                  <div className={`orb w-32 h-32 ${proj.accent === "cyan" ? "bg-brand-cyan/15" : "bg-brand-gold/15"}`} />
                  <div className={`relative z-10 text-5xl font-800 ${proj.accent === "cyan" ? "text-brand-cyan/15" : "text-brand-gold/15"}`} style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}>{proj.title.split(" ").map((w: string) => w[0]).join("")}</div>
                  <div className="absolute top-3 left-3"><span className={`tag-badge text-[10px] px-2 py-1 rounded-md ${proj.accent === "cyan" ? "text-brand-cyan bg-brand-cyan/15 border border-brand-cyan/25" : "text-brand-gold bg-brand-gold/15 border border-brand-gold/25"}`}>{proj.category}</span></div>
                  <span className="absolute top-3 right-3 text-brand-muted text-[10px]" style={{ fontFamily: "var(--font-jetbrains)" }}>{proj.year}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-white font-600 text-lg mb-2" style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}>{proj.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-4">{proj.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">{proj.tech.slice(0, 3).map((t: string) => (<span key={t} className="text-[11px] text-brand-muted border border-brand-border/70 rounded px-2 py-0.5" style={{ fontFamily: "var(--font-jetbrains)" }}>{t}</span>))}{proj.tech.length > 3 && <span className="text-[11px] text-brand-muted px-2 py-0.5">+{proj.tech.length - 3}</span>}</div>
                  <div className="flex gap-2">
                    {proj.url && (<a href={proj.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all ${proj.accent === "cyan" ? "text-brand-cyan border-brand-cyan/25 hover:bg-brand-cyan/10" : "text-brand-gold border-brand-gold/25 hover:bg-brand-gold/10"}`}>Live Site <ExternalLink className="w-3 h-3" /></a>)}
                    <Link href={`/projects/${proj.id}`} className="inline-flex items-center gap-1.5 text-xs text-brand-muted border border-brand-border hover:border-brand-cyan/25 hover:text-white px-3 py-1.5 rounded-lg transition-all">Case Study <ArrowRight className="w-3 h-3" /></Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
