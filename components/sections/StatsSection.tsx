"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Users, Code, Lightbulb } from "lucide-react";

const stats = [
  { value: 120, suffix: "+", label: "Projects Completed", icon: Code },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: Award },
  { value: 45, suffix: "+", label: "Happy Clients", icon: Users },
  { value: 6, suffix: "+", label: "Years of Innovation", icon: Lightbulb },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = target;
    const duration = 2000;
    const step = Math.ceil(duration / end);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 animated-grid opacity-50" />
      <div className="orb w-[500px] h-[300px] bg-brand-cyan/6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass border border-brand-border rounded-2xl p-6 text-center group hover:border-brand-cyan/30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-4 h-4 text-brand-cyan" />
              </div>
              <div
                className="text-3xl lg:text-4xl font-800 text-gradient-cyan mb-1 stat-number"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
              >
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-brand-muted text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* About teaser */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// Our Story</span>
            <h2
              className="font-display text-4xl lg:text-5xl font-800 text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Built by a Visionary,
              <br />
              <span className="text-gradient-gold">Driven by Results</span>
            </h2>
            <p className="text-brand-muted leading-relaxed mb-5">
              AlphaTech was founded by{" "}
              <span className="text-white font-medium">Mr. Isaac Arthur Fenyi</span> with a single
              conviction: technology should create real, measurable impact. We're not just
              developers — we're strategic partners in your digital transformation.
            </p>
            <p className="text-brand-muted leading-relaxed mb-8">
              From our base in West Africa to clients across the globe, we combine
              international standards with deep local insight to build platforms that last.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-brand-cyan hover:text-white transition-colors duration-200 font-medium text-sm group"
            >
              Meet the Team
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Visual card stack */}
            <div className="relative h-80">
              {/* Back card */}
              <div className="absolute top-4 right-4 left-4 h-full glass border border-brand-border rounded-2xl opacity-40 rotate-2" />
              {/* Middle card */}
              <div className="absolute top-2 right-2 left-2 h-full glass border border-brand-border rounded-2xl opacity-60 rotate-1" />
              {/* Front card */}
              <div className="relative h-full glass border border-brand-cyan/20 rounded-2xl p-8 flex flex-col justify-between overflow-hidden">
                <div className="orb w-40 h-40 bg-brand-cyan/10 -top-10 -right-10" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center mb-4">
                    <Lightbulb className="w-5 h-5 text-brand-cyan" />
                  </div>
                  <h3
                    className="text-white font-600 text-xl mb-2"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                  >
                    Our Mission
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed">
                    To empower businesses with intelligent digital infrastructure that scales
                    with ambition and drives sustainable growth.
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-brand-border/50">
                  <div>
                    <div className="text-xs text-brand-muted mb-0.5">Founded by</div>
                    <div className="text-white text-sm font-medium">Mr. Isaac Arthur Fenyi</div>
                  </div>
                  <div className="ml-auto">
                    <span className="tag-badge text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 px-2 py-1 rounded-md">
                      Est. 2018
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
