"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import clsx from "clsx";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { href: "/projects?cat=residential", label: "Residential" },
      { href: "/projects?cat=commercial",  label: "Commercial" },
      { href: "/projects?cat=industrial",  label: "Industrial" },
      { href: "/projects?cat=structural",  label: "Structural" },
      { href: "/projects?cat=bim",         label: "BIM" },
    ],
  },
  { href: "/bim",           label: "BIM & 3D" },
  { href: "/structural",    label: "Structural" },
  { href: "/house-planning",label: "House Planning" },
  { href: "/skills",        label: "Skills" },
  { href: "/contact",       label: "Contact" },
];

export default function Nav() {
  const pathname  = usePathname();
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        transition: "background 0.35s, border-color 0.35s, box-shadow 0.35s",
        background: scrolled ? "rgba(17,19,21,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.35)" : "none",
      }}
    >
      {/* Copper accent — left vertical line */}
      <div
        style={{
          position: "absolute",
          left: 0, top: 0, bottom: 0,
          width: "3px",
          background: "linear-gradient(to bottom, transparent, #B86B45 40%, #B86B45 60%, transparent)",
          opacity: 0.7,
        }}
      />

      <nav style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>

          {/* ── Logo ── */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            {/* M badge */}
            <div style={{
              width: "36px", height: "36px",
              borderRadius: "8px",
              border: "1.5px solid rgba(184,107,69,0.4)",
              background: "rgba(184,107,69,0.08)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
              transition: "background 0.25s, border-color 0.25s",
            }}>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "12px", fontWeight: 700, color: "#B86B45" }}>
                M
              </span>
            </div>

            {/* Name + title */}
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2, overflow: "hidden" }}
              className="hidden sm:flex">
              {/* Animated per-word name */}
              <div style={{ display: "flex", alignItems: "center", fontWeight: 800, fontSize: "13px", letterSpacing: "0.06em" }}>
                <span className="logo-word logo-word-1" style={{ color: "#F4F1EA" }}>MADHU</span>
                <span className="logo-word logo-word-2" style={{ color: "#B86B45" }}>&nbsp;SUDHAN&nbsp;</span>
                <span className="logo-word logo-word-3" style={{ color: "#F4F1EA" }}>REDDY</span>
              </div>
              <span style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "9px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(96,120,138,1)",
                marginTop: "2px",
              }}>
                Civil Engineer
              </span>
            </div>
          </Link>

          {/* ── Desktop nav links ── */}
          <div className="hidden lg:flex" style={{ alignItems: "center", gap: "2px" }}>
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  style={{ position: "relative" }}
                  onMouseEnter={() => setDropdown(true)}
                  onMouseLeave={() => setDropdown(false)}
                >
                  <button style={{
                    display: "flex", alignItems: "center", gap: "4px",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 500,
                    border: "none",
                    cursor: "pointer",
                    background: "transparent",
                    color: isActive(link.href) ? "#B86B45" : "rgba(244,241,234,0.55)",
                    transition: "color 0.2s, background 0.2s",
                  }}>
                    {link.label}
                    <ChevronDown size={11} style={{ transition: "transform 0.2s", transform: dropdown ? "rotate(180deg)" : "rotate(0deg)" }} />
                  </button>

                  {dropdown && (
                    <div style={{
                      position: "absolute",
                      top: "100%", left: 0,
                      marginTop: "6px",
                      width: "180px",
                      background: "#191C1F",
                      border: "1px solid rgba(184,107,69,0.15)",
                      borderRadius: "10px",
                      padding: "6px",
                      boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
                      animation: "fadeUp 0.2s ease forwards",
                    }}>
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} style={{
                          display: "block",
                          padding: "8px 12px",
                          borderRadius: "6px",
                          fontSize: "13px",
                          color: "rgba(244,241,234,0.55)",
                          textDecoration: "none",
                          transition: "color 0.2s, background 0.2s",
                        }}
                          onMouseEnter={e => {
                            e.currentTarget.style.color = "#F4F1EA";
                            e.currentTarget.style.background = "rgba(184,107,69,0.08)";
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.color = "rgba(244,241,234,0.55)";
                            e.currentTarget.style.background = "transparent";
                          }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 500,
                    textDecoration: "none",
                    color: isActive(link.href) ? "#B86B45" : "rgba(244,241,234,0.55)",
                    background: isActive(link.href) ? "rgba(184,107,69,0.08)" : "transparent",
                    transition: "color 0.2s, background 0.2s",
                  }}
                  onMouseEnter={e => {
                    if (!isActive(link.href)) {
                      e.currentTarget.style.color = "#F4F1EA";
                      e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive(link.href)) {
                      e.currentTarget.style.color = "rgba(244,241,234,0.55)";
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex" style={{ alignItems: "center", gap: "10px" }}>
            <Link href="/ai-assistant" style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "6px 14px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: 600,
              border: "1.5px solid rgba(96,120,138,0.4)",
              color: "#60788A",
              textDecoration: "none",
              transition: "border-color 0.2s, color 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#60788A"; e.currentTarget.style.color = "#7A94A6"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(96,120,138,0.4)"; e.currentTarget.style.color = "#60788A"; }}
            >
              🤖 AI Assistant
            </Link>
            <Link href="/contact" style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 18px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: 700,
              background: "#B86B45",
              color: "#F4F1EA",
              textDecoration: "none",
              letterSpacing: "0.02em",
              transition: "background 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#D4895F"; e.currentTarget.style.boxShadow = "0 0 20px rgba(184,107,69,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#B86B45"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Hire Me
            </Link>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
            aria-label="Toggle menu"
            style={{
              padding: "8px",
              borderRadius: "8px",
              border: "none",
              background: "transparent",
              color: "rgba(244,241,234,0.6)",
              cursor: "pointer",
            }}
          >
            {open ? <X size={20} color="#F4F1EA" /> : <Menu size={20} color="rgba(244,241,234,0.7)" />}
          </button>
        </div>

        {/* ── Mobile menu ── */}
        {open && (
          <div style={{
            margin: "0 0 12px",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid rgba(184,107,69,0.15)",
            background: "#191C1F",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  padding: "10px 12px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  color: isActive(link.href) ? "#B86B45" : "rgba(244,241,234,0.6)",
                  background: isActive(link.href) ? "rgba(184,107,69,0.08)" : "transparent",
                  transition: "color 0.2s, background 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", marginTop: "8px", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <Link href="/ai-assistant" onClick={() => setOpen(false)} style={{
                padding: "10px 16px", borderRadius: "8px", fontSize: "14px", fontWeight: 600,
                border: "1.5px solid rgba(96,120,138,0.4)", color: "#60788A", textDecoration: "none", textAlign: "center",
              }}>
                🤖 AI Assistant
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} style={{
                padding: "11px 16px", borderRadius: "8px", fontSize: "14px", fontWeight: 700,
                background: "#B86B45", color: "#F4F1EA", textDecoration: "none", textAlign: "center",
              }}>
                Hire Me
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
