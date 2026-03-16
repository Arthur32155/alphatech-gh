"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, ChevronDown } from "lucide-react";

const floatingStats = [
  { label: "Projects Delivered", value: "120+", pos: "top-[22%] right-[8%]" },
  { label: "Client Satisfaction", value: "98%", pos: "bottom-[30%] left-[6%]" },
  { label: "Years of Excellence", value: "06+", pos: "bottom-[18%] right-[12%]" },
];

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
        ctx.fill();
      });
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.04 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden w-full">
      {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Grid background */}
      <div className="absolute inset-0 animated-grid opacity-100 z-0" />

      {/* Gradient blobs */}
      <div className="orb w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-brand-cyan/10 top-[-100px] left-1/2 -translate-x-1/2 z-0" />
      <div className="orb w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] bg-blue-600/8 top-[30%] right-[-100px] z-0" />
      <div className="orb w-[150px] h-[150px] sm:w-[300px] sm:h-[300px] bg-brand-gold/6 bottom-[10%] left-[-80px] z-0" />

      {/* Hero center content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-28 pb-20 text-center w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 glass border border-brand-cyan/20 rounded-full px-3 py-1.5 mb-8 max-w-xs sm:max-w-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse-slow" />
          <span className="tag-badge text-brand-cyan">AlphaTech — Digital Intelligence Platform</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-800 tracking-tight leading-none mb-6"
          style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
        >
          <span className="text-gradient-white block mb-1">Intelligent</span>
          <span className="text-gradient-cyan block mb-1">Digital</span>
          <span className="text-gradient-white block">Solutions</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-brand-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-12"
        >
          We architect modern web platforms, automation systems, and intelligent
          digital experiences that transform how businesses operate in the digital age.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-2 text-brand-navy font-600 px-8 py-4 rounded-xl text-base"
            style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/platform"
            className="inline-flex items-center gap-2 glass border border-brand-border hover:border-brand-cyan/30 text-white font-medium px-8 py-4 rounded-xl text-base transition-all duration-300 hover:bg-brand-cyan/5"
          >
            <Play className="w-4 h-4 text-brand-cyan" />
            See the Platform
          </Link>
        </motion.div>

        {/* Tech stack marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative overflow-hidden border-t border-brand-border pt-8"
        >
          <p className="text-brand-muted text-xs tracking-widest uppercase mb-4 tag-badge">
            Technologies We Master
          </p>
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[
              "React", "Next.js", "TypeScript", "Node.js", "Python",
              "PostgreSQL", "MongoDB", "Tailwind", "Framer Motion",
              "AWS", "Vercel", "Docker", "GraphQL", "Prisma",
              "React", "Next.js", "TypeScript", "Node.js", "Python",
              "PostgreSQL", "MongoDB", "Tailwind", "Framer Motion",
              "AWS", "Vercel", "Docker", "GraphQL", "Prisma",
            ].map((tech, i) => (
              <span
                key={i}
                className="text-brand-muted text-sm font-medium"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {tech}
                <span className="text-brand-cyan/30 ml-8">·</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating stat cards */}
      {floatingStats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
          className={`absolute ${stat.pos} hidden xl:block z-10`}
        >
          <div className="glass border border-brand-border rounded-2xl px-5 py-4 animate-float" style={{ animationDelay: `${i * 1.2}s` }}>
            <div
              className="text-2xl font-800 text-gradient-cyan"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              {stat.value}
            </div>
            <div className="text-xs text-brand-muted mt-0.5">{stat.label}</div>
          </div>
        </motion.div>
      ))}

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="tag-badge text-brand-muted/50">Scroll</span>
        <ChevronDown className="w-4 h-4 text-brand-muted/40 animate-bounce" />
      </motion.div>
    </section>
  );
}
