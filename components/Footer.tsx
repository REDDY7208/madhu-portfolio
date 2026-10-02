import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Github, FileText, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Pages: [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/bim", label: "BIM & 3D" },
    { href: "/structural", label: "Structural Design" },
    { href: "/house-planning", label: "House Planning" },
    { href: "/skills", label: "Skills" },
    { href: "/contact", label: "Contact" },
  ],
  Services: [
    { href: "/services#structural", label: "Structural Design" },
    { href: "/services#bim", label: "BIM & 3D Modeling" },
    { href: "/services#planning", label: "Architectural Planning" },
    { href: "/services#estimation", label: "Quantity Estimation" },
    { href: "/services#construction", label: "Construction Planning" },
    { href: "/services#visualization", label: "3D Visualization" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#020818] border-t border-white/[0.06] mt-20">
      {/* Top CTA strip */}
      <div className="border-b border-white/[0.06] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="section-label">
                <span className="glow-dot" />
                Ready to Build?
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Let&apos;s Build Something <span className="gradient-text">Useful.</span>
              </h2>
              <p className="text-white/50 mt-2 text-sm">
                Civil engineering projects, BIM coordination, structural design — let&apos;s talk.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/ai-assistant" className="btn-outline">
                🤖 Ask AI
              </Link>
              <Link href="/contact" className="btn-primary">
                Start a Project
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                <span className="text-cyan-400 font-mono font-bold">M</span>
              </div>
              <span className="text-white font-bold text-lg">
                MADHU<span className="text-cyan-400">.CE</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Civil Engineer · BIM Specialist · Structural Design · AI-Assisted Engineering.
              Building practical, sustainable engineering solutions.
            </p>

            <div className="mt-6 space-y-3">
              <a href="mailto:madhu@example.com" className="flex items-center gap-3 text-white/50 hover:text-cyan-400 transition-colors text-sm group">
                <Mail size={15} className="text-cyan-400/60 group-hover:text-cyan-400" />
                madhu@example.com
              </a>
              <a href="tel:+919999999999" className="flex items-center gap-3 text-white/50 hover:text-cyan-400 transition-colors text-sm group">
                <Phone size={15} className="text-cyan-400/60 group-hover:text-cyan-400" />
                +91 99999 99999
              </a>
              <span className="flex items-center gap-3 text-white/50 text-sm">
                <MapPin size={15} className="text-cyan-400/60" />
                Hyderabad, India
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-cyan-400 hover:border-cyan-400/30 transition-all">
                <Linkedin size={15} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-cyan-400 hover:border-cyan-400/30 transition-all">
                <Github size={15} />
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-white/40 hover:text-cyan-400 hover:border-cyan-400/30 transition-all">
                <FileText size={15} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/40 hover:text-white text-sm transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Madhu Civil Engineering. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/20 text-xs">
            <span className="glow-dot w-1 h-1" />
            <span>Civil Engineer · BIM Specialist · Hyderabad, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
