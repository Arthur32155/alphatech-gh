"use client";

import { motion } from "framer-motion";
import { PlatformSection } from "@/components/sections/PlatformSection";
import { CTASection } from "@/components/sections/CTASection";
import { Layers, Server, Database, Code2, Cpu, Globe } from "lucide-react";

const stack = [
  {
    category: "Frontend",
    items: ["Next.js 14", "React 18", "TypeScript", "TailwindCSS", "Framer Motion"],
    icon: Layers,
    color: "cyan",
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "FastAPI", "GraphQL", "REST APIs"],
    icon: Server,
    color: "gold",
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM", "Supabase"],
    icon: Database,
    color: "cyan",
  },
  {
    category: "DevOps",
    items: ["Docker", "Vercel", "AWS", "GitHub Actions", "Nginx"],
    icon: Code2,
    color: "gold",
  },
  {
    category: "AI & Automation",
    items: ["OpenAI API", "LangChain", "n8n", "Zapier", "Custom ML Models"],
    icon: Cpu,
    color: "cyan",
  },
  {
    category: "Infrastructure",
    items: ["Cloudflare CDN", "Route 53", "S3 / CloudFront", "Load Balancing", "99.99% SLA"],
    icon: Globe,
    color: "gold",
  },
];

export function PlatformClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-50" />
        <div className="orb w-[600px] h-[400px] bg-brand-cyan/10 top-0 left-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// Technology Platform</span>
            <h1
              className="font-display text-5xl lg:text-7xl font-800 text-white leading-none mb-6"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Built on a
              <br />
              <span className="text-gradient-cyan">World-Class Stack</span>
            </h1>
            <p className="text-brand-muted text-xl max-w-xl mx-auto leading-relaxed">
              Our technology choices are deliberate, battle-tested, and optimized for the
              performance your business demands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech stack grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="font-display text-3xl font-700 text-white"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
            >
              Our Technology Stack
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stack.map((s, i) => (
              <motion.div
                key={s.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`glass border rounded-2xl p-7 ${
                  s.color === "cyan" ? "border-brand-border hover:border-brand-cyan/30" : "border-brand-border hover:border-brand-gold/30"
                } transition-all duration-300`}
              >
                <div className={`w-10 h-10 rounded-xl mb-5 flex items-center justify-center ${
                  s.color === "cyan"
                    ? "bg-brand-cyan/10 border border-brand-cyan/20"
                    : "bg-brand-gold/10 border border-brand-gold/20"
                }`}>
                  <s.icon className={`w-4 h-4 ${s.color === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`} />
                </div>
                <h3
                  className="text-white font-600 text-base mb-4"
                  style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                >
                  {s.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs text-brand-muted border border-brand-border/80 rounded-md px-2.5 py-1.5"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PlatformSection />
      <CTASection />
    </>
  );
}
