import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight, CheckCircle } from "lucide-react";
import PageShell from "@/components/PageShell";

const sections = [
  {
    icon: "🏛️",
    title: "RCC Design",
    desc: "Reinforced concrete column, beam, slab and shear wall design to IS 456 with ETABS analysis.",
    points: ["Column & beam design", "Two-way slab design", "Shear wall design", "IS 456 compliance"],
  },
  {
    icon: "🔩",
    title: "Steel Structures",
    desc: "Industrial and commercial steel structure design including portal frames and trusses.",
    points: ["Portal frame design", "Truss & purlin design", "Connection design", "IS 800 compliance"],
  },
  {
    icon: "⬛",
    title: "Foundation Design",
    desc: "Isolated, combined, raft and pile foundation design based on soil investigation data.",
    points: ["Isolated footings", "Raft foundation", "Pile design", "Soil settlement check"],
  },
  {
    icon: "📊",
    title: "Load Analysis",
    desc: "Dead, live, wind and seismic load calculations as per IS 875 and IS 1893.",
    points: ["Dead & live loads", "Wind load — IS 875", "Seismic load — IS 1893", "Load combinations"],
  },
  {
    icon: "📐",
    title: "Structural Drawings",
    desc: "Complete structural drawing sets including plans, sections, and bar bending schedules.",
    points: ["Column layout plan", "Beam layout plan", "Foundation plan", "Bar bending schedule"],
  },
  {
    icon: "📋",
    title: "Engineering Documentation",
    desc: "Calculation sheets, design reports, and structural specifications ready for submission.",
    points: ["Design calculations", "Structural report", "Specifications", "Approval drawings"],
  },
];

const gallery = [
  { label: "Structural Model", img: "/images/07-structural-design.jpg.png" },
  { label: "Column Layout", img: "/images/06-bim-3d.jpg.png" },
  { label: "Beam Layout", img: "/images/04-projects.jpg.png" },
  { label: "Foundation Plan", img: "/images/05-projectdetail.jpg.png" },
  { label: "Structural Details", img: "/images/02-about-site.jpg.png" },
];

const software = [
  { name: "ETABS", desc: "Multi-story RCC & steel analysis", icon: "🏢" },
  { name: "STAAD.Pro", desc: "Steel & general structural analysis", icon: "🔩" },
  { name: "SAFE", desc: "Slab & foundation design", icon: "⚙️" },
  { name: "AutoCAD", desc: "Structural drawings & detailing", icon: "📐" },
  { name: "Excel", desc: "Design calculations & BOQ", icon: "📊" },
];

export default function StructuralPage() {
  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/07-structural-design.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
              <ShieldCheck size={22} className="text-cyan-400" />
            </div>
            <div className="section-label">Structural Design</div>
          </div>
          <h1 className="section-heading max-w-xl">
            Safe. Efficient. <span className="gradient-text">Documented.</span>
          </h1>
          <p className="mt-5 text-white/70 max-w-xl text-lg">
            Complete structural design services — from load analysis to construction drawings — for
            residential, commercial and industrial buildings.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/projects?cat=structural" className="btn-primary">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline">Get Structural Design</Link>
          </div>
        </div>
      </section>

      {/* ── Sections grid ─────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-10">
            <span className="glow-dot" />
            Scope of Work
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((s) => (
              <div key={s.title} className="glass-card-hover p-6 space-y-4 rounded-2xl group">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="text-white font-bold text-lg group-hover:text-cyan-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-white/60 text-sm">
                      <CheckCircle size={12} className="text-cyan-400 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Software ──────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white/[0.01] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            Software I Use
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {software.map((sw) => (
              <div key={sw.name} className="glass-card-hover p-5 text-center space-y-2">
                <span className="text-3xl">{sw.icon}</span>
                <p className="text-white font-bold text-sm">{sw.name}</p>
                <p className="text-white/40 text-xs">{sw.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ───────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            Structural Gallery
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {gallery.map((item, i) => (
              <div
                key={item.label}
                className={`relative rounded-2xl overflow-hidden glass-card group ${i === 0 ? "md:col-span-2 md:row-span-2 h-64 md:h-auto" : "h-44"}`}
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/70 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="tag text-[10px]">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
