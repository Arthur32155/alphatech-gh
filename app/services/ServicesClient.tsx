"use client";

import { motion } from "framer-motion";
import { Globe, Cpu, Layers, Zap, LineChart, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/sections/CTASection";

const services = [
  {
    id: "web",
    icon: Globe,
    title: "Web Platform Development",
    subtitle: "Full-stack engineering from concept to production",
    desc: "We architect, design, and build high-performance web platforms. From marketing sites to complex SaaS applications, every project is engineered for speed, scalability, and user delight.",
    deliverables: [
      "Custom Next.js / React applications",
      "RESTful and GraphQL API development",
      "Database architecture & optimization",
      "Authentication & authorization systems",
      "Third-party integrations (payments, CRM, etc.)",
      "Deployment & DevOps pipelines",
    ],
    accent: "cyan",
  },
  {
    id: "automation",
    icon: Cpu,
    title: "Automation Systems",
    subtitle: "Intelligent workflow automation powered by AI",
    desc: "We design intelligent automation pipelines that reduce manual workload, eliminate human error, and free your team to focus on what matters most — strategy and growth.",
    deliverables: [
      "Business process automation (BPA)",
      "AI-assisted workflow pipelines",
      "Email, CRM, and sales automation",
      "Data scraping & enrichment systems",
      "Notification & alerting infrastructure",
      "Custom bot development",
    ],
    accent: "gold",
  },
  {
    id: "design",
    icon: Layers,
    title: "UI/UX Architecture",
    subtitle: "Interfaces designed for conversion and retention",
    desc: "We create interface systems that are not just beautiful — they're deeply strategic. Every design decision is grounded in user psychology, data, and business objectives.",
    deliverables: [
      "User experience research & mapping",
      "Wireframing & rapid prototyping",
      "High-fidelity UI design (Figma)",
      "Design system development",
      "Interaction & motion design",
      "Usability testing",
    ],
    accent: "cyan",
  },
  {
    id: "strategy",
    icon: LineChart,
    title: "Digital Strategy",
    subtitle: "Data-driven roadmaps for digital transformation",
    desc: "We partner with businesses to define, prioritize, and execute digital strategies that create measurable, sustainable competitive advantage.",
    deliverables: [
      "Digital transformation consulting",
      "Technology stack assessment",
      "Product roadmap development",
      "Competitive analysis",
      "KPI framework design",
      "Quarterly strategy reviews",
    ],
    accent: "gold",
  },
  {
    id: "mvp",
    icon: Zap,
    title: "Rapid Prototyping & MVP",
    subtitle: "Validate ideas fast. Scale what works.",
    desc: "Time to market is everything. Our MVP methodology takes you from idea to launchable product in weeks, not months — without compromising quality.",
    deliverables: [
      "Lean product scoping",
      "5-day design sprints",
      "4-week MVP builds",
      "User testing coordination",
      "Investor demo preparation",
      "Post-MVP iteration support",
    ],
    accent: "cyan",
  },
  {
    id: "security",
    icon: Shield,
    title: "Platform Security",
    subtitle: "Enterprise-grade protection for your digital assets",
    desc: "We implement security-first engineering practices and proactive monitoring to protect your platform and your users from evolving threats.",
    deliverables: [
      "Security architecture review",
      "Penetration testing",
      "OWASP compliance audits",
      "Data encryption implementation",
      "GDPR / compliance consulting",
      "Incident response planning",
    ],
    accent: "gold",
  },
];

export function ServicesClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-50" />
        <div className="orb w-[500px] h-[400px] bg-brand-cyan/8 top-0 right-0" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// Services</span>
            <h1
              className="font-display text-5xl lg:text-7xl font-800 text-white leading-none mb-6"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Everything You Need
              <br />
              <span className="text-gradient-cyan">to Win Digitally</span>
            </h1>
            <p className="text-brand-muted text-xl max-w-2xl mx-auto leading-relaxed">
              From strategy to execution, we provide the full spectrum of digital services
              that modern businesses require to thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 pb-28">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              id={svc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`glass border rounded-3xl p-10 overflow-hidden relative ${
                svc.accent === "cyan" ? "border-brand-border hover:border-brand-cyan/25" : "border-brand-border hover:border-brand-gold/25"
              } transition-all duration-400`}
            >
              <div className={`orb w-80 h-80 ${svc.accent === "cyan" ? "bg-brand-cyan/5" : "bg-brand-gold/5"} top-0 right-0`} />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      svc.accent === "cyan"
                        ? "bg-brand-cyan/10 border border-brand-cyan/20"
                        : "bg-brand-gold/10 border border-brand-gold/20"
                    }`}>
                      <svc.icon className={`w-5 h-5 ${svc.accent === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`} />
                    </div>
                    <span className={`tag-badge text-[10px] px-2.5 py-1 rounded-md ${
                      svc.accent === "cyan"
                        ? "text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20"
                        : "text-brand-gold bg-brand-gold/10 border border-brand-gold/20"
                    }`}>
                      Service 0{i + 1}
                    </span>
                  </div>
                  <h2
                    className="text-white font-700 text-2xl lg:text-3xl mb-2"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
                  >
                    {svc.title}
                  </h2>
                  <p className={`text-sm mb-5 ${svc.accent === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`}>
                    {svc.subtitle}
                  </p>
                  <p className="text-brand-muted leading-relaxed mb-8">{svc.desc}</p>
                  <Link
                    href="/contact"
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors group ${
                      svc.accent === "cyan" ? "text-brand-cyan hover:text-white" : "text-brand-gold hover:text-white"
                    }`}
                  >
                    Get a Quote <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div>
                  <h4 className="text-brand-muted text-xs tracking-widest uppercase mb-5 tag-badge">
                    What's Included
                  </h4>
                  <div className="space-y-3">
                    {svc.deliverables.map((d) => (
                      <div key={d} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${svc.accent === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`} />
                        <span className="text-brand-text text-sm">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
