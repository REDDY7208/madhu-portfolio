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
      { href: "/projects?cat=commercial", label: "Commercial" },
      { href: "/projects?cat=industrial", label: "Industrial" },
      { href: "/projects?cat=structural", label: "Structural" },
      { href: "/projects?cat=bim", label: "BIM" },
    ],
  },
  { href: "/bim", label: "BIM & 3D" },
  { href: "/structural", label: "Structural" },
  { href: "/house-planning", label: "House Planning" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#020818]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      )}
    >
      {/* Left-side cyan vertical accent line */}
      <div className="fixed top-0 left-0 w-[3px] h-16 bg-gradient-to-b from-cyan-400 via-cyan-400/60 to-transparent z-50" />
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center group-hover:bg-cyan-400/20 transition-all shrink-0">
              <span className="text-cyan-400 text-xs font-mono font-bold">M</span>
            </div>
            <div className="hidden sm:flex flex-col leading-tight overflow-hidden">
              {/* Name with per-word color + slide-in animation */}
              <div className="flex items-center font-bold text-sm tracking-wide">
                <span className="logo-word logo-word-1 text-white">MADHU</span>
                <span className="logo-word logo-word-2 text-red-400">&nbsp;SUDHAN&nbsp;</span>
                <span className="logo-word logo-word-3 text-white">REDDY</span>
              </div>
              <span className="text-cyan-400 text-[10px] font-mono tracking-[0.18em] uppercase">
                Civil Engineer
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(true)}
                  onMouseLeave={() => setDropdown(false)}
                >
                  <button
                    className={clsx(
                      "flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                      isActive(link.href)
                        ? "text-cyan-400"
                        : "text-white/60 hover:text-white hover:bg-white/[0.05]"
                    )}
                  >
                    {link.label}
                    <ChevronDown size={12} className={clsx("transition-transform", dropdown && "rotate-180")} />
                  </button>
                  {dropdown && (
                    <div className="absolute top-full left-0 mt-1 w-48 glass-card py-2 animate-fade-up">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-white/60 hover:text-white hover:bg-white/[0.05] transition-colors"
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
                  className={clsx(
                    "px-3 py-2 rounded-lg text-sm transition-all duration-200",
                    isActive(link.href)
                      ? "text-cyan-400 bg-cyan-400/10"
                      : "text-white/60 hover:text-white hover:bg-white/[0.05]"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/ai-assistant" className="btn-outline text-xs px-4 py-2">
              🤖 AI Assistant
            </Link>
            <Link href="/contact" className="btn-primary text-xs px-4 py-2">
              Hire Me
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.06] transition-all"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden glass-card mt-2 mb-4 p-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "px-3 py-2.5 rounded-lg text-sm transition-colors",
                  isActive(link.href)
                    ? "text-cyan-400 bg-cyan-400/10"
                    : "text-white/60 hover:text-white hover:bg-white/[0.05]"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-white/10 mt-2 pt-3 flex flex-col gap-2">
              <Link href="/ai-assistant" onClick={() => setOpen(false)} className="btn-outline text-sm">
                🤖 AI Assistant
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary text-sm">
                Hire Me
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
