"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden border border-brand-cyan/25 p-12 lg:p-16 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,240,255,0.06) 0%, rgba(13,21,37,0.95) 40%, rgba(245,200,66,0.04) 100%)",
          }}
        >
          {/* Orbs */}
          <div className="orb w-72 h-72 bg-brand-cyan/15 -top-20 -left-20" />
          <div className="orb w-48 h-48 bg-brand-gold/10 -bottom-10 -right-10" />

          {/* Animated border spin accent */}
          <div className="absolute inset-0 rounded-3xl">
            <div
              className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
            />
          </div>

          <div className="relative z-10">
            <span className="tag-badge text-brand-cyan mb-5 block">// Ready to Build?</span>
            <h2
              className="font-display text-4xl lg:text-6xl font-800 text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Let's Create Something
              <br />
              <span className="text-gradient-cyan">Extraordinary</span>
            </h2>
            <p className="text-brand-muted text-lg max-w-lg mx-auto mb-10 leading-relaxed">
              Whether you have a clear vision or just a bold idea — we're ready to help
              you build the digital future you deserve.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-shimmer inline-flex items-center gap-2 text-brand-navy font-600 px-8 py-4 rounded-xl text-base"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:Xentagetechage@gmail.com"
                className="inline-flex items-center gap-2 glass border border-brand-border hover:border-brand-cyan/30 text-brand-text hover:text-white px-8 py-4 rounded-xl text-base transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-brand-cyan" />
                Send an Email
              </a>
              <a
                href="https://wa.me/233249896308"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glass border border-brand-border hover:border-green-400/30 text-brand-text hover:text-white px-8 py-4 rounded-xl text-base transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
