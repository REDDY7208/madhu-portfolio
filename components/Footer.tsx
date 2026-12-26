"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Github, FileText, ArrowUpRight } from "lucide-react";

const pages = [
  { href: "/about",          label: "About" },
  { href: "/services",       label: "Services" },
  { href: "/projects",       label: "Projects" },
  { href: "/bim",            label: "BIM & 3D" },
  { href: "/structural",     label: "Structural Design" },
  { href: "/skills",         label: "Skills" },
  { href: "/contact",        label: "Contact" },
];

const services = [
  { href: "/house-planning",    label: "House Planning" },
  { href: "/structural",        label: "Structural Design" },
  { href: "/bim",               label: "BIM & 3D Modeling" },
  { href: "/services",          label: "3D Visualization" },
  { href: "/services",          label: "Construction Documentation" },
  { href: "/services",          label: "Quantity Estimation" },
];

const contact = [
  { icon: <Mail size={13} />,    text: "madhu@example.com",      href: "mailto:madhu@example.com" },
  { icon: <Phone size={13} />,   text: "+91 XXXXX XXXXX",         href: "tel:+910000000000" },
  { icon: <MapPin size={13} />,  text: "Hyderabad, India",        href: null },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0C0D0E", borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 0 }}>

      {/* ── Top CTA strip ── */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "4rem 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            padding: "2.5rem 3rem",
            borderRadius: "1.25rem",
            border: "1px solid rgba(184,107,69,0.15)",
            background: "rgba(184,107,69,0.04)",
          }}
            className="md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "11px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#B86B45",
                marginBottom: "0.75rem",
              }}>
                Ready to Build?
              </p>
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800, color: "#F4F1EA", lineHeight: 1.2 }}>
                Let&apos;s Turn Your Vision <span style={{ color: "#B86B45" }}>Into Reality.</span>
              </h2>
              <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "rgba(244,241,234,0.45)", lineHeight: 1.7 }}>
                Civil engineering, BIM coordination, structural design — let&apos;s discuss the project.
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}
              className="flex-wrap">
              <Link href="/ai-assistant" style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                padding: "10px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: 600,
                border: "1.5px solid rgba(96,120,138,0.4)", color: "#60788A", textDecoration: "none",
                transition: "border-color 0.2s, color 0.2s",
              }}>
                🤖 Ask AI
              </Link>
              <Link href="/contact" style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                padding: "11px 22px", borderRadius: "8px", fontSize: "13px", fontWeight: 700,
                background: "#B86B45", color: "#F4F1EA", textDecoration: "none",
                transition: "background 0.2s",
              }}>
                Start a Project <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "4rem 1.5rem" }}>
        <div style={{ display: "grid", gap: "3rem" }}
          className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid">

          {/* Brand column */}
          <div className="lg:col-span-1" style={{ gridColumn: "span 1" }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.25rem" }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "8px",
                border: "1.5px solid rgba(184,107,69,0.4)",
                background: "rgba(184,107,69,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "12px", fontWeight: 700, color: "#B86B45" }}>M</span>
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <p style={{ fontSize: "13px", fontWeight: 800, letterSpacing: "0.06em", color: "#F4F1EA" }}>
                  MADHU<span style={{ color: "#B86B45" }}>.CE</span>
                </p>
                <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9px", letterSpacing: "0.2em", color: "#60788A", textTransform: "uppercase" }}>
                  Civil Engineer
                </p>
              </div>
            </div>

            <p style={{ fontSize: "0.8125rem", color: "rgba(244,241,234,0.4)", lineHeight: 1.75, maxWidth: "240px", marginBottom: "1.5rem" }}>
              Civil Engineer · BIM Specialist · Structural Design.
              Engineering practical solutions through design, structure and digital technology.
            </p>

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "1.5rem" }}>
              {contact.map((c) => (
                <div key={c.text} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ color: "#B86B45", opacity: 0.7, flexShrink: 0 }}>{c.icon}</span>
                  {c.href ? (
                    <a href={c.href} style={{
                      fontSize: "0.8rem", color: "rgba(244,241,234,0.45)", textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.color = "#B86B45"}
                      onMouseLeave={e => e.currentTarget.style.color = "rgba(244,241,234,0.45)"}
                    >{c.text}</a>
                  ) : (
                    <span style={{ fontSize: "0.8rem", color: "rgba(244,241,234,0.45)" }}>{c.text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {[
                { href: "https://linkedin.com", icon: <Linkedin size={14} />, label: "LinkedIn" },
                { href: "https://github.com",   icon: <Github size={14} />,   label: "GitHub" },
                { href: "/resume.pdf",          icon: <FileText size={14} />, label: "Resume" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label} style={{
                  width: "34px", height: "34px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(244,241,234,0.35)",
                  textDecoration: "none",
                  transition: "color 0.2s, border-color 0.2s, background 0.2s",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = "#B86B45";
                    e.currentTarget.style.borderColor = "rgba(184,107,69,0.3)";
                    e.currentTarget.style.background = "rgba(184,107,69,0.06)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = "rgba(244,241,234,0.35)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#B86B45", marginBottom: "1.25rem" }}>
              Navigation
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {pages.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{
                    fontSize: "0.8125rem", color: "rgba(244,241,234,0.4)", textDecoration: "none",
                    transition: "color 0.2s", display: "flex", alignItems: "center", gap: "6px",
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = "#F4F1EA"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(244,241,234,0.4)"}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#B86B45", marginBottom: "1.25rem" }}>
              Services
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {services.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{
                    fontSize: "0.8125rem", color: "rgba(244,241,234,0.4)", textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = "#F4F1EA"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(244,241,234,0.4)"}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location / tagline */}
          <div>
            <h4 style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#B86B45", marginBottom: "1.25rem" }}>
              Location
            </h4>
            <p style={{ fontSize: "0.8rem", color: "rgba(244,241,234,0.4)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              Hyderabad, India<br />
              Available for remote &amp; on-site projects.
            </p>

            {/* Availability badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "8px 14px",
              borderRadius: "999px",
              border: "1px solid rgba(34,197,94,0.2)",
              background: "rgba(34,197,94,0.05)",
            }}>
              <span style={{
                width: "7px", height: "7px", borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 6px rgba(34,197,94,0.6)",
                animation: "pulse 2s ease-in-out infinite",
              }} />
              <span style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "rgba(244,241,234,0.5)", textTransform: "uppercase" }}>
                Available for Projects
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "1.25rem 0" }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem",
          display: "flex", flexDirection: "column", gap: "6px",
          alignItems: "center", justifyContent: "space-between",
        }} className="sm:flex-row">
          <p style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", color: "rgba(244,241,234,0.2)", letterSpacing: "0.05em" }}>
            © {new Date().getFullYear()} Madhu Sudhan Reddy. All rights reserved.
          </p>
          <p style={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace", color: "rgba(244,241,234,0.18)", letterSpacing: "0.08em" }}>
            CIVIL ENGINEER · BIM SPECIALIST · HYDERABAD, INDIA
          </p>
        </div>
      </div>
    </footer>
  );
}
