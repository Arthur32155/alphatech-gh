"use client";

import { motion } from "framer-motion";
import { CTASection } from "@/components/sections/CTASection";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    desc: "Every project is measured against clear outcomes. We only succeed when you succeed.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "No hidden costs, no jargon. Clear communication from brief to launch.",
  },
  {
    icon: Heart,
    title: "Client Partnership",
    desc: "We don't just build and hand over. We stay as strategic partners in your growth.",
  },
];

const milestones = [
  { year: "2018", event: "AlphaTech founded by Mr. Isaac Arthur Fenyi in Accra, Ghana." },
  { year: "2019", event: "First enterprise client — launched a logistics platform serving 5 countries." },
  { year: "2021", event: "Expanded service offerings into AI automation and data platforms." },
  { year: "2023", event: "Crossed 100+ project deliveries with 98% client satisfaction." },
  { year: "2024", event: "Launched Xentage platform — our internal SaaS showcase." },
  { year: "2025", event: "Continuing global expansion with clients across Africa, Europe & North America." },
];

export function AboutHero() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-60" />
        <div className="orb w-[500px] h-[400px] bg-brand-cyan/8 top-0 left-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// About Us</span>
            <h1
              className="font-display text-5xl lg:text-7xl font-800 text-white leading-none mb-6"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              We Build the
              <br />
              <span className="text-gradient-cyan">Digital Future</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed max-w-2xl">
              AlphaTech is a modern digital technology company founded by{" "}
              <strong className="text-white">Mr. Isaac Arthur Fenyi</strong> — built on the conviction
              that technology should create real, lasting business impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder spotlight */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="tag-badge text-brand-gold mb-4 block">// Founder</span>
              <h2
                className="font-display text-3xl lg:text-4xl font-800 text-white mb-5"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
              >
                Mr. Isaac Arthur Fenyi
                <br />
                <span className="text-gradient-gold text-2xl">Founder & Chief Architect</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-5">
                Mr. Isaac Arthur Fenyi is a visionary technologist, entrepreneur, and digital strategist
                with deep expertise in full-stack engineering, automation systems, and
                product design. He founded AlphaTech to bridge the gap between
                world-class digital execution and emerging markets.
              </p>
              <p className="text-brand-muted leading-relaxed mb-8">
                With a philosophy rooted in clarity, craft, and client partnership, Isaac
                has guided AlphaTech to deliver over 120 projects that collectively
                serve thousands of end-users across Africa, Europe, and North America.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Full-Stack Engineering", "Product Strategy", "AI Systems", "UX Architecture"].map((skill) => (
                  <span
                    key={skill}
                    className="text-xs text-brand-cyan border border-brand-cyan/20 bg-brand-cyan/5 px-3 py-1.5 rounded-lg"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative glass border border-brand-gold/20 rounded-3xl p-10 overflow-hidden">
                <div className="orb w-48 h-48 bg-brand-gold/10 -top-10 -right-10" />
                <div className="relative z-10 text-center">
                  <div
                    className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-gold/30 to-brand-gold/10 border border-brand-gold/30 flex items-center justify-center mx-auto mb-6 text-4xl font-800"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 800, color: "#f5c842" }}
                  >
                    IA
                  </div>
                  <h3
                    className="text-white text-xl font-600 mb-1"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                  >
                    Mr. Isaac Arthur Fenyi
                  </h3>
                  <p className="text-brand-muted text-sm mb-6">Founder & CEO, AlphaTech</p>
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-brand-border/50">
                    {[
                      { label: "Projects", value: "120+" },
                      { label: "Clients", value: "45+" },
                      { label: "Countries", value: "8+" },
                      { label: "Years", value: "6+" },
                    ].map((s) => (
                      <div key={s.label} className="text-center">
                        <div
                          className="text-xl font-700 text-gradient-gold"
                          style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
                        >
                          {s.value}
                        </div>
                        <div className="text-xs text-brand-muted">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// Core Values</span>
            <h2
              className="font-display text-3xl lg:text-4xl font-800 text-white"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              What We Stand For
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass border border-brand-border rounded-2xl p-7 hover:border-brand-cyan/25 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center mb-5">
                  <v.icon className="w-5 h-5 text-brand-cyan" />
                </div>
                <h3
                  className="text-white font-600 text-lg mb-3"
                  style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                >
                  {v.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 border-t border-brand-border">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// Our Journey</span>
            <h2
              className="font-display text-3xl lg:text-4xl font-800 text-white"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              A Track Record of Excellence
            </h2>
          </motion.div>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-6 items-start group"
              >
                <div className="flex-shrink-0 w-16 text-right">
                  <span
                    className="text-brand-cyan text-sm font-600"
                    style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 600 }}
                  >
                    {m.year}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan mt-0.5 flex-shrink-0" />
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 min-h-[2rem] bg-brand-border mt-1" />
                  )}
                </div>
                <div className="pb-6 flex-1">
                  <p className="text-brand-text text-sm leading-relaxed group-hover:text-white transition-colors">
                    {m.event}
                  </p>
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
