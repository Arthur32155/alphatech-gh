"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "Xentagetechage@gmail.com",
    href: "mailto:Xentagetechage@gmail.com",
    color: "cyan",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+233 249 896 308",
    href: "https://wa.me/233249896308",
    color: "green",
  },
  {
    icon: MapPin,
    label: "Based In",
    value: "Accra, Ghana",
    color: "gold",
  },
];

const services = [
  "Web Platform Development",
  "Automation Systems",
  "UI/UX Architecture",
  "Digital Strategy",
  "Rapid Prototyping",
  "Platform Security",
  "Other",
];

export function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-50" />
        <div className="orb w-[500px] h-[300px] bg-brand-cyan/8 top-0 left-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="tag-badge text-brand-cyan mb-4 block">// Contact</span>
            <h1
              className="font-display text-5xl lg:text-6xl font-800 text-white leading-none mb-4"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
            >
              Let's Build Something
              <br />
              <span className="text-gradient-cyan">Together</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-xl mx-auto">
              Tell us about your project. We'll respond within 24 hours with an initial consultation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 space-y-5"
            >
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="glass border border-brand-border rounded-2xl p-6 hover:border-brand-cyan/25 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${
                    info.color === "cyan" ? "bg-brand-cyan/10 border border-brand-cyan/20" :
                    info.color === "green" ? "bg-green-500/10 border border-green-500/20" :
                    "bg-brand-gold/10 border border-brand-gold/20"
                  }`}>
                    <info.icon className={`w-4 h-4 ${
                      info.color === "cyan" ? "text-brand-cyan" :
                      info.color === "green" ? "text-green-400" :
                      "text-brand-gold"
                    }`} />
                  </div>
                  <div className="text-brand-muted text-xs mb-1 tag-badge">{info.label}</div>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("https") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-white font-medium hover:text-brand-cyan transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <div className="text-white font-medium">{info.value}</div>
                  )}
                </div>
              ))}

              {/* Response promise */}
              <div className="glass border border-brand-gold/20 rounded-2xl p-6">
                <div className="text-brand-gold text-sm font-medium mb-2" style={{ fontFamily: "var(--font-syne)" }}>
                  ✦ Our Promise
                </div>
                <p className="text-brand-muted text-sm leading-relaxed">
                  Every inquiry receives a personal response from Mr. Isaac Arthur Fenyi within 24 hours.
                  No automated replies. No runaround.
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <div className="glass border border-brand-cyan/30 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[500px]">
                  <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center mb-6">
                    <CheckCircle className="w-7 h-7 text-brand-cyan" />
                  </div>
                  <h3
                    className="text-white font-700 text-2xl mb-3"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
                  >
                    Message Received!
                  </h3>
                  <p className="text-brand-muted leading-relaxed max-w-sm">
                    Thank you for reaching out. We'll review your project details and get back to
                    you within 24 hours.
                  </p>
                </div>
              ) : (
                <div className="glass border border-brand-border rounded-3xl p-8">
                  <h2
                    className="text-white font-600 text-xl mb-7"
                    style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                  >
                    Project Brief
                  </h2>
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="tag-badge text-brand-muted text-[10px] block mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan/50 transition-colors"
                          required
                        />
                      </div>
                      {/* Email */}
                      <div>
                        <label className="tag-badge text-brand-muted text-[10px] block mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan/50 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label className="tag-badge text-brand-muted text-[10px] block mb-2">
                        Company / Project Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company or project name"
                        className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan/50 transition-colors"
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label className="tag-badge text-brand-muted text-[10px] block mb-2">
                        Service Needed *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-cyan/50 transition-colors appearance-none"
                        required
                      >
                        <option value="" disabled>Select a service</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="tag-badge text-brand-muted text-[10px] block mb-2">
                        Estimated Budget (USD)
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-cyan/50 transition-colors appearance-none"
                      >
                        <option value="" disabled>Select budget range</option>
                        <option>$500 – $2,000</option>
                        <option>$2,000 – $5,000</option>
                        <option>$5,000 – $15,000</option>
                        <option>$15,000 – $50,000</option>
                        <option>$50,000+</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="tag-badge text-brand-muted text-[10px] block mb-2">
                        Project Details *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Describe your project, goals, and timeline..."
                        className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none"
                        required
                      />
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="btn-shimmer w-full flex items-center justify-center gap-2 text-brand-navy font-600 px-8 py-4 rounded-xl text-base disabled:opacity-60"
                      style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-brand-navy/50 border-t-brand-navy rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Project Brief
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
