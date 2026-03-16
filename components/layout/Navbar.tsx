"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/platform", label: "Platform" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 glass border-b border-brand-border/40"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-brand-cyan/10 border border-brand-cyan/30 group-hover:border-brand-cyan/60 transition-colors duration-300" />
              <Zap className="w-4 h-4 text-brand-cyan relative z-10" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div
                className="text-white font-display font-700 text-base tracking-tight"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                AlphaTech
                <span
                  className="text-brand-cyan ml-1"
                  style={{ fontFamily: "var(--font-jetbrains)", fontSize: "0.7rem" }}
                >
                </span>
              </div>
              <div className="text-[10px] text-brand-muted tracking-widest uppercase tag-badge">
                Digital Solutions
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg group ${
                  pathname === link.href
                    ? "text-brand-cyan"
                    : "text-brand-text hover:text-white"
                }`}
              >
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="mailto:Xentagetechage@gmail.com"
              className="text-sm text-brand-muted hover:text-brand-cyan transition-colors duration-200"
            >
              Get in touch
            </a>
            <Link
              href="/contact"
              className="btn-shimmer text-brand-navy text-sm font-600 font-display px-5 py-2.5 rounded-lg"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
            >
              Start Project
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-brand-text hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 glass pt-20 lg:hidden"
          >
            <nav className="flex flex-col gap-1 p-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all ${
                      pathname === link.href
                        ? "text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20"
                        : "text-brand-text hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-brand-cyan"
                      style={{ opacity: pathname === link.href ? 1 : 0.3 }}
                    />
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6 pt-6 border-t border-brand-border"
              >
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-shimmer block text-center text-brand-navy font-600 px-6 py-3.5 rounded-xl"
                  style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                >
                  Start a Project
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
