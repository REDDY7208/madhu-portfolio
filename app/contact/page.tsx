"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Github, FileText, Send, CheckCircle } from "lucide-react";
import PageShell from "@/components/PageShell";

const contactInfo = [
  { icon: <Mail size={18} className="text-cyan-400" />, label: "Email", value: "madhu@example.com", href: "mailto:madhu@example.com" },
  { icon: <Phone size={18} className="text-cyan-400" />, label: "Phone", value: "+91 99999 99999", href: "tel:+919999999999" },
  { icon: <MapPin size={18} className="text-cyan-400" />, label: "Location", value: "Hyderabad, India", href: null },
  { icon: <Linkedin size={18} className="text-cyan-400" />, label: "LinkedIn", value: "linkedin.com/in/madhu-ce", href: "https://linkedin.com" },
  { icon: <Github size={18} className="text-cyan-400" />, label: "GitHub", value: "github.com/madhu-ce", href: "https://github.com" },
  { icon: <FileText size={18} className="text-cyan-400" />, label: "Resume", value: "Download PDF", href: "/resume.pdf" },
];

const projectTypes = [
  "Residential Building",
  "Commercial Building",
  "Industrial Structure",
  "BIM Coordination",
  "Structural Design",
  "House Planning",
  "3D Visualization",
  "Quantity Estimation",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: send to API route or email service
    setSubmitted(true);
  };

  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/10-contact-footer.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            Get in Touch
          </div>
          <h1 className="section-heading mt-2">
            Let&apos;s Build Something <span className="gradient-text">Useful.</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-xl text-lg">
            Civil engineering projects, BIM coordination, structural design, house planning
            — reach out and let&apos;s discuss your project.
          </p>
        </div>
      </section>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left: contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-white font-bold text-xl mb-6">Contact Details</h2>
                <div className="space-y-3">
                  {contactInfo.map((c) => (
                    <div key={c.label} className="glass-card-hover p-4 rounded-xl flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
                        {c.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest">{c.label}</p>
                        {c.href ? (
                          <a
                            href={c.href}
                            target={c.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="text-white text-sm hover:text-cyan-400 transition-colors truncate block"
                          >
                            {c.value}
                          </a>
                        ) : (
                          <p className="text-white text-sm">{c.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response time */}
              <div className="glass-card p-5 rounded-2xl border border-cyan-400/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <h3 className="text-white text-sm font-semibold">Response Time</h3>
                </div>
                <p className="text-white/40 text-xs">
                  I usually respond within 24 hours on working days.
                </p>
              </div>

              {/* AI CTA */}
              <div className="glass-card p-5 rounded-2xl">
                <p className="text-white/50 text-sm mb-3">Have a quick question first?</p>
                <Link href="/ai-assistant" className="btn-outline w-full justify-center">
                  🤖 Ask AI Assistant
                </Link>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="glass-card p-12 rounded-2xl text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-green-400/10 border border-green-400/30 flex items-center justify-center mx-auto">
                    <CheckCircle size={28} className="text-green-400" />
                  </div>
                  <h3 className="text-white font-bold text-xl">Enquiry Sent!</h3>
                  <p className="text-white/50">
                    Thanks for reaching out. I&apos;ll review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline mx-auto"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-5">
                  <h2 className="text-white font-bold text-xl mb-2">Project Enquiry</h2>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full name"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">
                      Project Type
                    </label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="form-input bg-[#020818]"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">
                      Budget / Area
                    </label>
                    <input
                      type="text"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      placeholder="e.g. ₹20–30 Lakhs / 1500 sq.ft"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">
                      Project Description *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project — location, scope, timeline, any specific requirements..."
                      className="form-input resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send size={16} />
                    Send Enquiry
                  </button>

                  <p className="text-white/20 text-xs text-center">
                    Your information is kept private and never shared.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
