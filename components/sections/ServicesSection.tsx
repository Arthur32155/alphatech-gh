"use client";

import { motion } from "framer-motion";
import { Globe, Cpu, Layers, Zap, LineChart, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Globe,
    title: "Web Platform Development",
    desc: "High-performance, scalable web applications built with modern frameworks. From MVPs to enterprise systems.",
    tag: "Full-Stack",
    color: "cyan",
  },
  {
    icon: Cpu,
    title: "Automation Systems",
    desc: "Intelligent workflow automation that eliminates repetitive tasks and optimizes your business operations at scale.",
    tag: "AI-Powered",
    color: "gold",
  },
  {
    icon: Layers,
    title: "UI/UX Architecture",
    desc: "Crafting interfaces that are not just beautiful but deeply functional — designed for conversion and retention.",
    tag: "Design Systems",
    color: "cyan",
  },
  {
    icon: LineChart,
    title: "Digital Strategy",
    desc: "Data-driven strategic roadmaps that align your digital investments with measurable business outcomes.",
    tag: "Consulting",
    color: "gold",
  },
  {
    icon: Zap,
    title: "Rapid Prototyping",
    desc: "From concept to clickable prototype in days. Validate your ideas fast before committing to full development.",
    tag: "MVP Builder",
    color: "cyan",
  },
  {
    icon: Shield,
    title: "Platform Security",
    desc: "Enterprise-grade security architecture, compliance management, and proactive vulnerability monitoring.",
    tag: "Security",
    color: "gold",
  },
];

export function ServicesSection() {
  return (
    <section className="py-28 relative overflow-hidden" id="services">
      {/* BG accent */}
      <div className="orb w-[500px] h-[500px] bg-brand-gold/5 top-1/2 right-[-100px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="tag-badge text-brand-cyan mb-4 block">
            // What We Do
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="font-display text-4xl lg:text-5xl font-800 text-white leading-tight"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Services Built for the
              <br />
              <span className="text-gradient-cyan">Digital-First World</span>
            </h2>
            <p className="text-brand-muted max-w-sm leading-relaxed">
              Every service we offer is designed to create lasting competitive advantage for our clients.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative glass border border-brand-border rounded-2xl p-7 hover:border-brand-cyan/30 transition-all duration-400 cursor-default overflow-hidden"
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                svc.color === "cyan" ? "bg-glow-cyan" : "bg-glow-gold"
              }`} />

              {/* Tag */}
              <div className="inline-block mb-5">
                <span className={`tag-badge px-2.5 py-1 rounded-md text-[10px] ${
                  svc.color === "cyan"
                    ? "text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20"
                    : "text-brand-gold bg-brand-gold/10 border border-brand-gold/20"
                }`}>
                  {svc.tag}
                </span>
              </div>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl mb-5 flex items-center justify-center ${
                svc.color === "cyan"
                  ? "bg-brand-cyan/10 border border-brand-cyan/20"
                  : "bg-brand-gold/10 border border-brand-gold/20"
              }`}>
                <svc.icon className={`w-5 h-5 ${svc.color === "cyan" ? "text-brand-cyan" : "text-brand-gold"}`} />
              </div>

              <h3
                className="text-white font-600 text-lg mb-3 leading-tight"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
              >
                {svc.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">{svc.desc}</p>

              {/* Arrow */}
              <div className="mt-6 flex items-center gap-1.5 text-brand-muted group-hover:text-brand-cyan transition-colors duration-200">
                <span className="text-xs font-medium">Learn more</span>
                <ArrowRight className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex items-center justify-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-brand-border hover:border-brand-cyan/40 text-brand-text hover:text-white px-8 py-3.5 rounded-xl transition-all duration-300 text-sm font-medium"
          >
            Explore All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
