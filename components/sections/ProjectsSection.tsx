"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Xentage Digital Hub",
    category: "Web Platform",
    desc: "Full-stack digital agency platform with service booking, project management, and client portal — built on Next.js.",
    url: "https://xentage.vercel.app",
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Prisma"],
    accent: "cyan",
    size: "large",
  },
  {
    title: "AutoFlow CRM",
    category: "Automation System",
    desc: "Intelligent customer relationship management with AI-driven follow-up automation.",
    tech: ["React", "Node.js", "MongoDB", "OpenAI"],
    accent: "gold",
    size: "small",
  },
  {
    title: "DataPulse Analytics",
    category: "Dashboard Platform",
    desc: "Real-time business analytics dashboard with predictive insights and custom reporting.",
    tech: ["Next.js", "D3.js", "PostgreSQL"],
    accent: "cyan",
    size: "small",
  },
  {
    title: "NexCommerce",
    category: "E-Commerce Platform",
    desc: "Modern headless commerce platform with advanced product management, payments, and logistics integrations.",
    tech: ["Next.js", "Stripe", "Sanity", "Vercel"],
    accent: "gold",
    size: "large",
  },
];

export function ProjectsSection() {
  return (
    <section className="py-28 relative overflow-hidden" id="projects">
      <div className="orb w-[400px] h-[400px] bg-brand-gold/5 bottom-10 right-0" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="tag-badge text-brand-cyan mb-4 block">// Featured Work</span>
            <h2
              className="font-display text-4xl lg:text-5xl font-800 text-white leading-tight"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Projects That
              <br />
              <span className="text-gradient-gold">Define Excellence</span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-brand-muted hover:text-white transition-colors text-sm group flex-shrink-0"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative glass border border-brand-border rounded-2xl overflow-hidden hover:border-brand-cyan/30 transition-all duration-400"
            >
              {/* Project visual header */}
              <div
                className={`relative h-48 flex items-center justify-center overflow-hidden ${
                  proj.accent === "cyan" ? "bg-brand-cyan/5" : "bg-brand-gold/5"
                }`}
              >
                <div className={`orb w-48 h-48 ${proj.accent === "cyan" ? "bg-brand-cyan/15" : "bg-brand-gold/15"}`} />
                <div className="relative z-10 text-center">
                  <div
                    className={`text-7xl font-800 opacity-10 ${proj.accent === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`}
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
                  >
                    {proj.title.split(" ").map(w => w[0]).join("")}
                  </div>
                </div>
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className={`tag-badge px-2.5 py-1 rounded-md text-[10px] ${
                    proj.accent === "cyan"
                      ? "text-brand-cyan bg-brand-cyan/15 border border-brand-cyan/25"
                      : "text-brand-gold bg-brand-gold/15 border border-brand-gold/25"
                  }`}>
                    {proj.category}
                  </span>
                </div>
                {/* External link */}
                {proj.url && (
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-8 h-8 glass border border-brand-border rounded-lg flex items-center justify-center text-brand-muted hover:text-brand-cyan hover:border-brand-cyan/30 transition-all duration-200"
                    onClick={e => e.stopPropagation()}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Content */}
              <div className="p-7">
                <h3
                  className="text-white font-600 text-xl mb-3"
                  style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                >
                  {proj.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-5">{proj.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] text-brand-muted border border-brand-border rounded-md px-2.5 py-1"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
