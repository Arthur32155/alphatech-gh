"use client";

import Link from "next/link";
import { Zap, Mail, Phone, ArrowUpRight, Github, Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Platform", href: "/platform" },
    { label: "Projects", href: "/projects" },
  ],
  Services: [
    { label: "Web Development", href: "/services#web" },
    { label: "Automation Systems", href: "/services#automation" },
    { label: "Digital Strategy", href: "/services#strategy" },
    { label: "UI/UX Design", href: "/services#design" },
  ],
  Contact: [
    { label: "Get a Quote", href: "/contact" },
    { label: "Partnership", href: "/contact#partnership" },
    { label: "Support", href: "/contact#support" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-brand-border bg-brand-dark overflow-hidden">
      {/* Background orb */}
      <div className="orb w-96 h-96 bg-brand-cyan/5 bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-brand-cyan/10 border border-brand-cyan/30">
                <Zap className="w-5 h-5 text-brand-cyan" strokeWidth={2.5} />
              </div>
              <div>
                <div
                  className="text-white font-700 text-lg tracking-tight"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  AlphaTech{" "}
                  <span
                    className="text-brand-cyan"
                    style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.75rem" }}
                  >
                  </span>
                </div>
              </div>
            </Link>

            <p className="text-brand-muted text-sm leading-relaxed mb-8 max-w-xs">
              A modern digital technology platform focused on intelligent digital solutions,
              automation systems, and world-class web platforms.
            </p>

            <div className="space-y-3 mb-8">
              <a
                href="mailto:Xentagetechage@gmail.com"
                className="flex items-center gap-3 text-sm text-brand-muted hover:text-brand-cyan transition-colors group"
              >
                <Mail className="w-4 h-4" />
                <span>Xentagetechage@gmail.com</span>
              </a>
              <a
                href="https://wa.me/233249896308"
                className="flex items-center gap-3 text-sm text-brand-muted hover:text-brand-cyan transition-colors group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="w-4 h-4" />
                <span>+233 249 896 308</span>
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 glass-light rounded-lg flex items-center justify-center text-brand-muted hover:text-brand-cyan hover:border-brand-cyan/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-white text-sm font-600 mb-5 tracking-wide"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-muted hover:text-brand-cyan transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-brand-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-muted text-xs">
            © {new Date().getFullYear()} AlphaTech. All rights reserved. Founded by{" "}
            <span className="text-brand-text">Mr. Isaac Arthur Fenyi</span>.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-brand-muted hover:text-brand-text transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-brand-muted hover:text-brand-text transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
