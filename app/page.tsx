import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight,
  MapPin, Calendar,
  CheckCircle, Target, Zap, Shield,
  Building2, Layers, Home, PenTool, ClipboardList, FileText,
} from "lucide-react";
import { projects } from "@/data/content";

// ─── Section data ────────────────────────────────────────────────────────────

const engineeringStages = [
  {
    num: "01",
    title: "Architectural Planning",
    desc: "Functional layouts, space planning and building concepts designed with practical construction requirements in mind.",
    icon: <Home size={22} className="text-cyan-400" />,
  },
  {
    num: "02",
    title: "Structural Engineering",
    desc: "Structural concepts focused on strength, stability, safety and efficient use of materials.",
    icon: <Building2 size={22} className="text-cyan-400" />,
  },
  {
    num: "03",
    title: "BIM & Digital Modeling",
    desc: "Detailed BIM models that connect design, coordination and project information in a clear digital environment.",
    icon: <Layers size={22} className="text-cyan-400" />,
  },
  {
    num: "04",
    title: "3D Visualization",
    desc: "Realistic 3D models and visualizations that make engineering concepts easier to understand before construction begins.",
    icon: <PenTool size={22} className="text-cyan-400" />,
  },
  {
    num: "05",
    title: "Construction Planning",
    desc: "Organized planning, documentation and coordination to support efficient project execution.",
    icon: <ClipboardList size={22} className="text-cyan-400" />,
  },
  {
    num: "06",
    title: "Engineering Documentation",
    desc: "Clear drawings, technical documentation and project information prepared for practical execution.",
    icon: <FileText size={22} className="text-cyan-400" />,
  },
];

const services = [
  { icon: "🏠", title: "House Planning", desc: "Residential planning, floor layouts, space utilization and construction-ready concepts." },
  { icon: "🏢", title: "Building Design", desc: "Building concepts developed with functionality, aesthetics and engineering requirements in mind." },
  { icon: "🏗️", title: "Structural Design", desc: "Structural planning and analysis focused on safe, efficient and reliable structures." },
  { icon: "🧩", title: "BIM Modeling", desc: "Intelligent 3D building models for design development, coordination and documentation." },
  { icon: "🎨", title: "3D Visualization", desc: "High-quality architectural and engineering visualizations for presentations and project communication." },
  { icon: "📋", title: "Construction Documentation", desc: "Detailed drawings and documentation supporting accurate project execution." },
];

const workflow = [
  { num: "01", title: "DISCOVER", desc: "Understand the project, requirements and objectives." },
  { num: "02", title: "PLAN", desc: "Develop the engineering approach, layouts and project strategy." },
  { num: "03", title: "DESIGN", desc: "Create detailed engineering and structural solutions." },
  { num: "04", title: "VISUALIZE", desc: "Use BIM and 3D tools to communicate the design clearly." },
  { num: "05", title: "DELIVER", desc: "Prepare documentation and support practical project execution." },
];

const toolkit = [
  { cat: "BIM & Modeling", tools: ["Revit", "Navisworks"] },
  { cat: "Structural Engineering", tools: ["ETABS", "STAAD.Pro"] },
  { cat: "CAD & Drafting", tools: ["AutoCAD"] },
  { cat: "Visualization", tools: ["Lumion"] },
  { cat: "Modern Engineering", tools: ["AI-Assisted Workflows"] },
];

const stats = [
  { value: "20+", label: "Projects Completed" },
  { value: "15+", label: "Building Designs" },
  { value: "10+", label: "BIM Models" },
  { value: "5+", label: "Years Experience" },
];

const whyMe = [
  { icon: <Target size={20} className="text-cyan-400" />, title: "Technical Precision", desc: "Every detail matters — from dimensions and drawings to structural decisions." },
  { icon: <CheckCircle size={20} className="text-cyan-400" />, title: "Practical Solutions", desc: "Engineering concepts are developed with real construction conditions in mind." },
  { icon: <Zap size={20} className="text-cyan-400" />, title: "Digital Expertise", desc: "Modern BIM, CAD, structural and visualization tools improve project communication." },
  { icon: <Shield size={20} className="text-cyan-400" />, title: "Clear Communication", desc: "Complex engineering information presented in a way clients and teams can understand." },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <main className="min-h-screen">

      {/* ══════════════════════════════════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/01-home-hero.jpg.png')" }}
        />
        {/* subtle dark base so text is readable */}
        <div className="absolute inset-0 bg-[#020818]/55" />

        <div className="relative w-full px-4 sm:px-8 lg:px-16 pt-24 pb-20">
          <div className="max-w-2xl space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.12]">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/70 text-xs font-mono tracking-widest uppercase">Available for Projects</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Design.{" "}
                <span className="gradient-text">Plan.</span>
                <br />
                Build Better.
              </h1>
              <div className="h-px w-24 bg-gradient-to-r from-cyan-400 to-transparent" />
            </div>

            {/* Title */}
            <p className="text-cyan-400 font-mono text-sm tracking-[0.15em]">
              Civil Engineer · BIM Specialist · Structural Design · AI-Assisted Engineering
            </p>

            {/* Description */}
            <p className="text-white/80 text-lg leading-relaxed max-w-2xl">
              I transform engineering concepts into practical, accurate and build-ready solutions — combining
              civil engineering, structural design, BIM, 3D visualization and modern digital tools.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn-primary">
                Explore Projects <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-outline">
                Start a Project
              </Link>
              <Link href="/ai-assistant" className="btn-ghost">
                🤖 Talk to AI Assistant
              </Link>
            </div>

            {/* Software strip */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Revit", "ETABS", "AutoCAD", "STAAD.Pro", "Navisworks", "Lumion"].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/30 text-xs font-mono tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyan-400/50 to-transparent" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          2. ENGINEERING AT EVERY STAGE
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#020818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              Engineering at Every Stage
            </div>
            <h2 className="section-heading">
              From Concept to <span className="gradient-text">Construction</span>
            </h2>
            <p className="mt-4 text-white/50 max-w-2xl mx-auto text-lg">
              A complete engineering approach covering planning, design, visualization and construction documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineeringStages.map((s) => (
              <div key={s.num} className="glass-card-hover p-7 rounded-2xl space-y-4 group">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                    {s.icon}
                  </div>
                  <span className="text-5xl font-bold text-white/[0.04] font-mono select-none">{s.num}</span>
                </div>
                <h3 className="text-white font-bold text-lg group-hover:text-cyan-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          3. ABOUT
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Image */}
            <div className="relative">
              <div className="glass-card p-2 rounded-3xl overflow-hidden">
                <div className="relative h-[520px] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/02-about-site.jpg.png"
                    alt="Madhu Sudan Reddy — Civil Engineer"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/60 via-transparent to-transparent" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 glass-card px-5 py-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-sm font-semibold">Available for Projects</span>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="space-y-8">
              <div>
                <div className="section-label">
                  <span className="glow-dot" />
                  About
                </div>
                <h2 className="section-heading mt-2">
                  Engineering Built on <span className="gradient-text">Precision</span>
                </h2>
              </div>

              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  Madhu Sudan Reddy is a Civil Engineering professional focused on transforming ideas
                  into practical engineering solutions.
                </p>
                <p>
                  With an approach that combines technical understanding, design thinking, digital modeling
                  and practical construction knowledge, the goal is to create solutions that are not only
                  visually impressive but also technically meaningful and buildable.
                </p>
                <p>
                  From initial planning and structural concepts to BIM coordination, 3D visualization and
                  construction documentation, every stage is approached with attention to accuracy, quality
                  and detail.
                </p>
              </div>

              {/* Highlight row */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "PRECISION", desc: "Engineering decisions backed by technical understanding." },
                  { title: "PRACTICALITY", desc: "Solutions designed with real-world construction in mind." },
                  { title: "INNOVATION", desc: "Modern digital tools supporting better engineering workflows." },
                  { title: "QUALITY", desc: "Attention to detail from concept through documentation." },
                ].map((h) => (
                  <div key={h.title} className="glass-card p-4 rounded-xl space-y-1">
                    <p className="text-cyan-400 text-xs font-mono font-bold tracking-widest">{h.title}</p>
                    <p className="text-white/40 text-xs leading-relaxed">{h.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Link href="/about" className="btn-primary">
                  Learn More <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Hire Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          4. WHAT I DO — SERVICES
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#020818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              What I Do
            </div>
            <h2 className="section-heading">
              Engineering <span className="gradient-text">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="glass-card-hover p-7 rounded-2xl space-y-3 group">
                <span className="text-4xl">{s.icon}</span>
                <h3 className="text-white font-bold text-lg group-hover:text-cyan-400 transition-colors">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          5. SELECTED PROJECTS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
            <div>
              <div className="section-label">
                <span className="glow-dot" />
                Selected Projects
              </div>
              <h2 className="section-heading">
                Built & <span className="gradient-text">Delivered</span>
              </h2>
            </div>
            <Link href="/projects" className="btn-outline shrink-0">
              View All Projects <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="space-y-6">
            {featured.map((p, i) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="glass-card-hover group grid md:grid-cols-5 overflow-hidden rounded-2xl"
              >
                {/* Image — 2 cols */}
                <div className="md:col-span-2 relative h-56 md:h-auto overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#020818]/30 md:bg-gradient-to-l" />
                  <div className="absolute top-4 left-4">
                    <span className="tag text-[10px]">{p.type}</span>
                  </div>
                </div>

                {/* Content — 3 cols */}
                <div className="md:col-span-3 p-8 flex flex-col justify-center space-y-4">
                  <p className="text-white/30 text-xs font-mono tracking-widest">PROJECT {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="text-white font-bold text-2xl group-hover:text-cyan-400 transition-colors">
                    {p.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {p.services.map((s) => (
                      <span key={s} className="tag text-[10px]">{s}</span>
                    ))}
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{p.description}</p>
                  <div className="flex items-center gap-4 text-white/30 text-xs">
                    <span className="flex items-center gap-1"><MapPin size={11} />{p.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={11} />{p.year}</span>
                    <span>{p.area}</span>
                  </div>
                  <span className="text-cyan-400 text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    View Project <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          6. HOW I WORK — WORKFLOW
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#020818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              How I Work
            </div>
            <h2 className="section-heading">
              From Idea to <span className="gradient-text">Execution</span>
            </h2>
          </div>

          {/* Horizontal timeline */}
          <div className="relative">
            {/* connecting line */}
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {workflow.map((step, i) => (
                <div key={step.num} className="flex flex-col items-center text-center space-y-4 relative">
                  {/* Circle */}
                  <div className="w-20 h-20 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex flex-col items-center justify-center gap-1 relative z-10">
                    <span className="text-cyan-400 font-bold text-lg font-mono">{step.num}</span>
                  </div>
                  {/* Mobile arrow */}
                  {i < workflow.length - 1 && (
                    <div className="lg:hidden text-cyan-400/40 text-2xl">↓</div>
                  )}
                  <div className="space-y-2">
                    <p className="text-white font-bold text-sm tracking-widest">{step.title}</p>
                    <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          7. DIGITAL ENGINEERING TOOLKIT
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              Technology
            </div>
            <h2 className="section-heading">
              Digital Engineering <span className="gradient-text">Toolkit</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {toolkit.map((t) => (
              <div key={t.cat} className="glass-card-hover p-6 rounded-2xl space-y-3 text-center group">
                <p className="text-white font-semibold text-sm group-hover:text-cyan-400 transition-colors">{t.cat}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {t.tools.map((tool) => (
                    <span key={tool} className="tag text-[10px]">{tool}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          8. ENGINEERING BY THE NUMBERS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#020818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              Engineering by the Numbers
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="glass-card-hover p-8 rounded-2xl text-center space-y-2">
                <p className="text-5xl font-bold gradient-text">{s.value}</p>
                <p className="text-white/50 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          9. WHY MADHU
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              Why Madhu
            </div>
            <h2 className="section-heading">
              More Than Design.{" "}
              <span className="gradient-text">Engineering That Works.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMe.map((w) => (
              <div key={w.title} className="glass-card-hover p-7 rounded-2xl space-y-4 group">
                <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                  {w.icon}
                </div>
                <h3 className="text-white font-bold text-base group-hover:text-cyan-400 transition-colors">{w.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          10. QUOTE
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#020818]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 md:p-16 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute inset-0 hero-glow opacity-40" />
            <div className="relative space-y-6">
              <span className="text-6xl text-cyan-400/30 font-serif leading-none select-none">&ldquo;</span>
              <p className="text-white/80 text-xl md:text-2xl leading-relaxed font-light italic">
                Good engineering is not only about how a structure looks.
                It is about how intelligently it is planned, how precisely it is built,
                and how confidently it performs.
              </p>
              <div className="pt-4 border-t border-white/[0.08] space-y-1">
                <p className="text-white font-bold">Madhu Sudan Reddy</p>
                <p className="text-cyan-400 text-sm font-mono tracking-widest">Civil Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          11. FINAL CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-12 md:p-20 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute inset-0 parallax-bg" style={{ backgroundImage: "url('/images/01-home-hero.jpg.png')" }} />
            <div className="absolute inset-0 bg-[#020818]/75" />
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="relative space-y-6">
              <div className="section-label justify-center">
                <span className="glow-dot" />
                Have a Project in Mind?
              </div>
              <h2 className="section-heading">
                Let&apos;s Turn Your Engineering{" "}
                <span className="gradient-text">Vision Into Reality.</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
                Whether you are planning a residential building, developing a commercial project,
                creating a BIM model, or looking for structural and visualization support —
                let&apos;s discuss the project.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link href="/contact" className="btn-primary">
                  Start a Project <ArrowRight size={16} />
                </Link>
                <Link href="/projects" className="btn-outline">
                  View Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
