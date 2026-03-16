"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Cpu, Database, Globe, Lock, Zap, RefreshCw } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Zap,
    title: "Lightning Performance",
    desc: "Edge-optimized delivery with sub-100ms load times. Built for speed from the ground up.",
  },
  {
    icon: Cpu,
    title: "AI-Enhanced Automation",
    desc: "Intelligent process automation that learns and adapts to your workflow patterns.",
  },
  {
    icon: Database,
    title: "Real-Time Data Sync",
    desc: "Seamless data pipelines with real-time synchronization across all your platforms.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    desc: "Zero-trust architecture with end-to-end encryption and compliance management.",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    desc: "Deployed across worldwide CDN nodes ensuring 99.99% uptime and low latency.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Deployment",
    desc: "Automated CI/CD pipelines for rapid iteration without service interruption.",
  },
];

const checks = [
  "Next.js App Router & Server Components",
  "TypeScript-first development",
  "Automated testing suites",
  "Progressive Web App ready",
  "SEO-optimized architecture",
  "WCAG 2.1 accessibility compliance",
];

export function PlatformSection() {
  return (
    <section className="py-28 relative overflow-hidden" id="platform">
      <div className="orb w-[600px] h-[400px] bg-brand-cyan/6 top-0 left-[-150px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="tag-badge text-brand-cyan mb-4 block">// Platform Capabilities</span>
          <h2
            className="font-display text-4xl lg:text-5xl font-800 text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
          >
            A Platform That Works
            <br />
            <span className="text-gradient-cyan">As Hard as You Do</span>
          </h2>
          <p className="text-brand-muted max-w-xl mx-auto">
            Every project is built on our battle-tested platform architecture — engineered for
            performance, security, and infinite scalability.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass border border-brand-border rounded-2xl p-6 hover:border-brand-cyan/25 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/15 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-cyan/15 transition-colors">
                  <f.icon className="w-4 h-4 text-brand-cyan" />
                </div>
                <div>
                  <h3
                    className="text-white font-600 text-base mb-2"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative glass border border-brand-cyan/20 rounded-3xl p-10 overflow-hidden"
        >
          <div className="orb w-64 h-64 bg-brand-cyan/10 -top-10 -right-10" />
          <div className="orb w-48 h-48 bg-brand-gold/8 bottom-0 left-10" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3
                className="text-white font-700 text-2xl lg:text-3xl mb-3"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
              >
                Built on Modern Standards
              </h3>
              <p className="text-brand-muted leading-relaxed mb-6">
                Every line of code we write adheres to industry-leading standards in performance,
                security, and maintainability.
              </p>
              <Link
                href="/platform"
                className="btn-shimmer inline-flex items-center gap-2 text-brand-navy font-600 px-6 py-3 rounded-xl text-sm"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
              >
                Explore Platform
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {checks.map((check, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                  <span className="text-sm text-brand-text">{check}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
