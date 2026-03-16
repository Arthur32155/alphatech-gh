"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Kwame Asante",
    role: "CEO, TechBridge Ghana",
    quote:
      "AlphaTech didn't just build our platform — they reimagined our entire digital operation. The results exceeded every KPI we set. Truly world-class execution.",
    rating: 5,
  },
  {
    name: "Amina Diallo",
    role: "CTO, Nexus Finance",
    quote:
      "The level of technical sophistication they brought to our automation system was remarkable. We cut operational costs by 40% in the first quarter. Isaac and his team are exceptional.",
    rating: 5,
  },
  {
    name: "James Osei-Bonsu",
    role: "Founder, LogiChain Africa",
    quote:
      "Working with AlphaTech felt like having a top-tier Silicon Valley team right here in Africa. Professional, fast, and deeply invested in our success.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="orb w-[500px] h-[300px] bg-brand-cyan/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="tag-badge text-brand-cyan mb-4 block">// Client Stories</span>
          <h2
            className="font-display text-4xl lg:text-5xl font-800 text-white"
            style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
          >
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass border border-brand-border rounded-2xl p-7 hover:border-brand-cyan/25 transition-all duration-300 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                ))}
              </div>

              <Quote className="w-6 h-6 text-brand-cyan/30 mb-4" />

              <p className="text-brand-text text-sm leading-relaxed flex-1 mb-6 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-brand-border/50">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-cyan/30 to-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan text-sm font-600" style={{ fontFamily: "var(--font-syne)" }}>
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-white text-sm font-medium">{t.name}</div>
                  <div className="text-brand-muted text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
