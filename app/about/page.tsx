import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Briefcase, Star, ArrowRight, Download } from "lucide-react";
import PageShell from "@/components/PageShell";

const education = [
  { degree: "B.Tech – Civil Engineering", school: "Jawaharlal Nehru Technological University", year: "2015–2019", grade: "First Class" },
  { degree: "AutoCAD Certified Professional", school: "Autodesk Certification", year: "2020", grade: "Certified" },
  { degree: "Revit Architecture", school: "Autodesk Authorized Training", year: "2021", grade: "Advanced" },
];

const experience = [
  {
    role: "Senior Civil Engineer",
    company: "ABC Infrastructure Pvt. Ltd.",
    period: "2022 – Present",
    type: "Residential · Commercial",
    points: [
      "Led BIM coordination for 8+ projects using Revit & Navisworks",
      "Prepared structural drawings for G+5 residential buildings",
      "Managed quantity estimation and BOQ preparation",
    ],
  },
  {
    role: "Civil Engineer",
    company: "XYZ Constructions",
    period: "2019 – 2022",
    type: "Industrial · Structural",
    points: [
      "Designed RCC structures using ETABS and SAFE",
      "Prepared construction drawings with AutoCAD",
      "Coordinated with architects on building design documentation",
    ],
  },
];

const specializations = [
  { icon: "🏗️", title: "Structural Design", desc: "RCC, steel, foundation" },
  { icon: "📐", title: "BIM Modeling", desc: "Revit, Navisworks, coordination" },
  { icon: "🎨", title: "3D Visualization", desc: "Lumion, SketchUp, renders" },
  { icon: "📋", title: "Construction Planning", desc: "Scheduling, documentation" },
];

export default function AboutPage() {
  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/02-about-site.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            Who I Am
          </div>
          <h1 className="section-heading mt-2">
            Engineering with <span className="gradient-text">Clarity.</span>
          </h1>
        </div>
      </section>

      {/* ── Intro + Image ─────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: text */}
            <div className="space-y-8">
              <p className="text-white/70 text-lg leading-relaxed">
                I am a Civil Engineer focused on building planning, structural design, BIM workflows
                and digital engineering documentation. With 5+ years of hands-on project experience,
                I bring together technical precision and clear visual communication.
              </p>
              <p className="text-white/50 leading-relaxed">
                My work spans residential villas, commercial offices, industrial warehouses and
                apartment complexes — each delivered with coordinated drawings, structural analysis
                and BIM models ready for construction.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Experience", value: "5+ Years" },
                  { label: "Projects", value: "20+" },
                  { label: "Location", value: "Hyderabad" },
                  { label: "Availability", value: "Open to Work" },
                ].map((f) => (
                  <div key={f.label} className="glass-card p-4">
                    <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-1">{f.label}</p>
                    <p className="text-white font-semibold">{f.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Link href="/contact" className="btn-primary">
                  Hire Me <ArrowRight size={16} />
                </Link>
                <a href="/resume.pdf" download className="btn-outline">
                  <Download size={15} /> Resume
                </a>
              </div>
            </div>

            {/* Right: image */}
            <div className="relative">
              <div className="glass-card p-2 rounded-3xl overflow-hidden">
                <div className="relative h-[500px] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/02-about-site.jpg.png"
                    alt="Civil Engineer at work"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/60 via-transparent to-transparent" />
                </div>
              </div>
              {/* Floating tag */}
              <div className="absolute -bottom-4 -left-4 glass-card p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-sm font-semibold">Available for Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Specializations ───────────────────────────────────────────────── */}
      <section className="py-16 border-y border-white/[0.06] bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-6">
            <span className="glow-dot" />
            Specialization
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {specializations.map((s) => (
              <div key={s.title} className="glass-card-hover p-5 space-y-2 text-center">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="text-white font-semibold text-sm">{s.title}</h3>
                <p className="text-white/40 text-xs">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education ─────────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                  <GraduationCap size={18} className="text-cyan-400" />
                </div>
                <h2 className="text-xl font-bold text-white">Education</h2>
              </div>
              <div className="space-y-4">
                {education.map((e, i) => (
                  <div key={i} className="glass-card-hover p-5 rounded-2xl space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-white font-semibold text-sm">{e.degree}</h3>
                      <span className="tag text-[10px] shrink-0">{e.grade}</span>
                    </div>
                    <p className="text-white/50 text-xs">{e.school}</p>
                    <p className="text-cyan-400/70 text-xs font-mono">{e.year}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
                  <Briefcase size={18} className="text-cyan-400" />
                </div>
                <h2 className="text-xl font-bold text-white">Experience</h2>
              </div>
              <div className="space-y-4">
                {experience.map((ex, i) => (
                  <div key={i} className="glass-card-hover p-5 rounded-2xl space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-white font-semibold text-sm">{ex.role}</h3>
                        <p className="text-cyan-400/80 text-xs">{ex.company}</p>
                      </div>
                      <span className="text-white/30 text-xs font-mono shrink-0">{ex.period}</span>
                    </div>
                    <span className="tag text-[10px]">{ex.type}</span>
                    <ul className="space-y-1.5">
                      {ex.points.map((pt, j) => (
                        <li key={j} className="flex items-start gap-2 text-white/50 text-xs">
                          <Star size={10} className="text-cyan-400/60 mt-0.5 shrink-0" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
