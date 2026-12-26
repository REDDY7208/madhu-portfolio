"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowDown, ArrowUpRight,
  MapPin, Calendar,
  Building2, Layers, Home, PenTool, ClipboardList, FileText,
  Target, Zap, Shield, CheckCircle,
  ChevronRight,
} from "lucide-react";
import { projects } from "@/data/content";

// ─── Counter hook ─────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

// ─── Scroll progress ─────────────────────────────────────────────────────────
function ScrollProgress() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setWidth(pct);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      className="fixed top-0 left-0 h-[2px] z-[100] transition-all duration-100"
      style={{ width: `${width}%`, background: "linear-gradient(90deg, #B86B45, #D4895F)" }}
    />
  );
}

// ─── Stat card with count-up ──────────────────────────────────────────────────
function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center space-y-2">
      <p className="eng-stat-number">
        {count}<span className="text-[#B86B45]">{suffix}</span>
      </p>
      <p className="text-offwhite/50 text-sm font-mono tracking-wide uppercase">{label}</p>
    </div>
  );
}

// ─── Reveal wrapper (scroll into view) ──────────────────────────────────────
function Reveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <main className="min-h-screen" style={{ background: "#111315", color: "#F4F1EA" }}>
      <ScrollProgress />

      {/* ════════════════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/01-home-hero.jpg.png')" }}
        />
        {/* Layered overlays — heavy left, fading right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111315]/95 via-[#111315]/70 to-[#111315]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/80 via-transparent to-transparent" />

        {/* Engineering grid overlay */}
        <div className="absolute inset-0 bg-eng-grid opacity-30" />

        {/* Copper left accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-[#B86B45] to-transparent opacity-60" />

        <div className="relative w-full px-4 sm:px-8 lg:px-20 pt-24 pb-20">
          <div className="max-w-3xl space-y-6 sm:space-y-8">

            {/* Eyebrow */}
            <Reveal>
              <p className="eng-label">
                <span className="inline-block w-6 h-[1.5px] bg-[#B86B45] mr-2" />
                Civil Engineering · BIM · Structural Design
              </p>
            </Reveal>

            {/* Headline */}
            <Reveal delay={100}>
              <h1 className="font-extrabold leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.4rem,5.5vw,4.5rem)", color: "#F4F1EA" }}>
                Engineering Ideas Into<br />
                <span style={{ color: "#B86B45" }}>Structures That Work.</span>
              </h1>
            </Reveal>

            {/* Sub */}
            <Reveal delay={180}>
              <p style={{ color: "rgba(244,241,234,0.65)", fontSize: "1.125rem", lineHeight: "1.75" }}>
                Plan with purpose. Design with precision. Build with confidence.
              </p>
              <p className="mt-3" style={{ color: "rgba(244,241,234,0.55)", fontSize: "1rem", lineHeight: "1.8", maxWidth: "36rem" }}>
                I create practical engineering solutions across residential planning, structural design,
                BIM coordination, 3D visualization and construction documentation — bringing design and
                engineering together through modern digital workflows.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={260}>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/projects" className="btn-primary">
                  Explore My Work <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Start a Project
                </Link>
                <Link href="#approach" className="btn-ghost text-sm" style={{ color: "rgba(244,241,234,0.5)" }}>
                  View Capabilities <ArrowDown size={14} />
                </Link>
              </div>
            </Reveal>

            {/* Labels strip — flex-wrap so it doesn't overflow on small screens */}
            <Reveal delay={340}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {["PLAN","MODEL","ANALYZE","BUILD"].map((l, i) => (
                  <div key={l} className="flex items-center gap-2">
                    {i > 0 && <span style={{ color: "#B86B45", opacity: 0.4 }}>·</span>}
                    <span className="font-mono text-xs tracking-widest" style={{ color: "rgba(244,241,234,0.35)" }}>{l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="absolute bottom-0 left-0 right-0 border-t" style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(17,19,21,0.85)", backdropFilter: "blur(12px)" }}>
          <div className="px-6 sm:px-10 lg:px-20 py-4 flex flex-wrap items-center gap-8">
            {[
              { n: "5+", l: "Years Experience" },
              { n: "20+", l: "Projects" },
              { n: "10+", l: "BIM Models" },
            ].map((s) => (
              <div key={s.l} className="flex items-center gap-3">
                <span className="font-bold text-lg" style={{ color: "#B86B45" }}>{s.n}</span>
                <span className="text-sm font-mono tracking-wide" style={{ color: "rgba(244,241,234,0.4)" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-20 right-10 hidden lg:flex flex-col items-center gap-2 opacity-40">
          <span className="font-mono text-[10px] tracking-[0.2em] rotate-90 origin-center" style={{ color: "rgba(244,241,234,0.5)" }}>SCROLL</span>
          <div className="w-[1px] h-12" style={{ background: "linear-gradient(to bottom, #B86B45, transparent)" }} />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          01 — ENGINEERING APPROACH
      ════════════════════════════════════════════════════════════════════ */}
      <section id="approach" className="py-16 sm:py-28" style={{ background: "#F4F1EA", color: "#202326" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-20 items-start">

            {/* Left */}
            <Reveal>
              <p className="eng-label-light font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#8F4E2C" }}>
                <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
                01 / Engineering Approach
              </p>
              <h2 className="font-extrabold leading-tight tracking-tight" style={{ fontSize: "clamp(1.8rem,3.5vw,3rem)", color: "#202326" }}>
                Where Design Meets<br /><span style={{ color: "#B86B45" }}>Engineering.</span>
              </h2>
              <div className="w-10 h-[2px] mt-5 mb-6" style={{ background: "#B86B45" }} />
              <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(32,35,38,0.7)" }}>
                Good buildings begin long before construction. Every project needs a balance between
                function, structure, aesthetics, constructability and clear documentation.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "rgba(32,35,38,0.7)" }}>
                My approach combines civil engineering fundamentals with BIM, structural analysis,
                visualization and digital tools to turn an initial concept into an organized,
                build-ready solution.
              </p>
            </Reveal>

            {/* Right — 3 principles */}
            <div className="space-y-5">
              {[
                { n: "01", title: "THINK", desc: "Understand the site, requirements, users and project objectives." },
                { n: "02", title: "ENGINEER", desc: "Develop practical layouts, structural systems and coordinated models." },
                { n: "03", title: "DELIVER", desc: "Create clear drawings, documentation and visual information for execution." },
              ].map((p, i) => (
                <Reveal key={p.n} delay={i * 100}>
                  <div className="flex gap-5 p-6 rounded-xl border transition-all duration-300 group"
                    style={{ background: "#fff", borderColor: "#D8D4CC" }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = "#B86B45")}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = "#D8D4CC")}
                  >
                    <span className="font-mono text-2xl font-bold shrink-0 mt-1" style={{ color: "#B86B45", opacity: 0.4 }}>{p.n}</span>
                    <div>
                      <p className="font-bold tracking-widest text-xs font-mono mb-2" style={{ color: "#B86B45" }}>{p.title}</p>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(32,35,38,0.65)" }}>{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          02 — SERVICES
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-28" style={{ background: "#111315" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-20">

          <Reveal>
            <p className="eng-label">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              02 / Capabilities
            </p>
            <h2 className="eng-heading mt-2">
              One Project.<br />
              <span style={{ color: "#B86B45" }}>Multiple Engineering Disciplines.</span>
            </h2>
            <p className="mt-4 text-base max-w-xl" style={{ color: "rgba(244,241,234,0.5)", lineHeight: "1.8" }}>
              From the first sketch to construction documentation, every stage is connected.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { n:"01", icon:<Home size={20}/>, title:"Architectural Planning", desc:"Residential and building layouts designed around space, circulation, functionality and practical construction requirements.", tags:["Planning","Floor Plans","Space Optimization"] },
              { n:"02", icon:<Building2 size={20}/>, title:"Structural Engineering", desc:"Structural concepts focused on strength, stability, load paths and efficient structural systems.", tags:["Structural Analysis","RCC","Steel","Foundations"] },
              { n:"03", icon:<Layers size={20}/>, title:"BIM & Digital Modeling", desc:"Information-rich 3D models that bring architectural, structural and project information into one coordinated environment.", tags:["Revit","Navisworks","BIM Coordination"] },
              { n:"04", icon:<PenTool size={20}/>, title:"3D Visualization", desc:"Transform technical designs into realistic visual experiences that help clients understand the project before construction.", tags:["3D Modeling","Rendering","Presentation"] },
              { n:"05", icon:<FileText size={20}/>, title:"Construction Documentation", desc:"Clear technical drawings and organized project information designed to support execution.", tags:["Working Drawings","Details","Documentation"] },
              { n:"06", icon:<ClipboardList size={20}/>, title:"Quantity & Planning", desc:"Organized project information supporting estimation, material planning and construction decisions.", tags:["Quantity Takeoff","BOQ","Planning"] },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 60}>
                <div className="eng-card p-7 rounded-2xl h-full flex flex-col gap-5">
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(184,107,69,0.12)", color: "#B86B45" }}>
                      {s.icon}
                    </div>
                    <span className="font-mono text-3xl font-bold" style={{ color: "rgba(244,241,234,0.04)" }}>{s.n}</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="font-bold text-base" style={{ color: "#F4F1EA" }}>{s.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(244,241,234,0.5)" }}>{s.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                    {s.tags.map(t => <span key={t} className="tag text-[10px]">{t}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-12 text-center">
              <Link href="/services" className="btn-outline">
                View All Services <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          03 — FEATURED PROJECTS
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-28" style={{ background: "#F4F1EA", color: "#202326" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-20">

          <Reveal>
            <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#8F4E2C" }}>
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              03 / Selected Work
            </p>
            <h2 className="font-extrabold leading-tight tracking-tight mb-2" style={{ fontSize: "clamp(1.8rem,3.5vw,3rem)", color: "#202326" }}>
              From Drawings to <span style={{ color: "#B86B45" }}>Buildable Solutions.</span>
            </h2>
            <p className="text-base max-w-xl" style={{ color: "rgba(32,35,38,0.6)", lineHeight: "1.8" }}>
              A selection of projects demonstrating planning, structural thinking, BIM coordination and visualization.
            </p>
          </Reveal>

          <div className="mt-16 space-y-6">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <Link href={`/projects/${p.id}`}
                  className="grid md:grid-cols-5 rounded-2xl overflow-hidden group transition-all duration-500"
                  style={{ border: "1px solid #D8D4CC", background: "#fff" }}
                >
                  {/* Image */}
                  <div className="md:col-span-2 relative h-60 md:h-auto overflow-hidden">
                    <Image src={p.image} alt={p.name} fill
                      className="object-cover img-hover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                    <div className="absolute top-4 left-4">
                      <span className="tag text-[10px]">{p.type}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-3 p-5 sm:p-8 md:p-10 flex flex-col justify-center gap-3 sm:gap-4">
                    <p className="font-mono text-xs tracking-widest" style={{ color: "#B86B45", opacity: 0.7 }}>
                      PROJECT {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-bold text-xl sm:text-2xl transition-colors duration-300 group-hover:text-[#B86B45]" style={{ color: "#202326" }}>
                      {p.name}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {p.services.map(s => (
                        <span key={s} className="font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border" style={{ borderColor: "#D8D4CC", color: "rgba(32,35,38,0.5)" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(32,35,38,0.6)" }}>{p.description}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono" style={{ color: "rgba(32,35,38,0.4)" }}>
                      <span className="flex items-center gap-1"><MapPin size={11} />{p.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={11} />{p.year}</span>
                      <span>{p.area}</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-sm transition-all duration-300 group-hover:gap-3" style={{ color: "#B86B45" }}>
                      Explore Project <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-12 text-center">
              <Link href="/projects" className="btn-primary-dark inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm"
                style={{ background: "#202326", color: "#F4F1EA" }}
              >
                See All Projects <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          04 — WORKFLOW
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-28" style={{ background: "#191C1F" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-20">

          <Reveal>
            <p className="eng-label">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              04 / Workflow
            </p>
            <h2 className="eng-heading mt-2">
              A Clear Process<br />
              <span style={{ color: "#B86B45" }}>From Idea to Execution.</span>
            </h2>
          </Reveal>

          {/* Horizontal timeline */}
          <div className="mt-20 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-[1px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(184,107,69,0.3) 20%, rgba(184,107,69,0.3) 80%, transparent)" }} />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {[
                { n:"01", title:"DISCOVER", detail:"Requirements · Site · Budget · Objectives" },
                { n:"02", title:"PLAN",     detail:"Layout · Space · Structure · Strategy" },
                { n:"03", title:"DESIGN",   detail:"Drawings · Structural Systems · BIM" },
                { n:"04", title:"COORDINATE", detail:"Models · Clash Detection · Documentation" },
                { n:"05", title:"DELIVER",  detail:"Drawings · Visuals · Technical Information" },
              ].map((step, i) => (
                <Reveal key={step.n} delay={i * 80}>
                  <div className="flex flex-col items-center text-center gap-4">
                    {/* Circle */}
                    <div className="relative z-10 w-16 h-16 rounded-xl flex flex-col items-center justify-center border-2 transition-all duration-300"
                      style={{ background: "#191C1F", borderColor: "rgba(184,107,69,0.3)" }}
                    >
                      <span className="font-mono font-bold text-base" style={{ color: "#B86B45" }}>{step.n}</span>
                    </div>
                    {/* Mobile arrow */}
                    {i < 4 && <div className="lg:hidden text-xl" style={{ color: "rgba(184,107,69,0.3)" }}>↓</div>}
                    <div className="space-y-2">
                      <p className="font-bold tracking-[0.15em] text-xs font-mono" style={{ color: "#F4F1EA" }}>{step.title}</p>
                      <p className="text-xs font-mono leading-relaxed" style={{ color: "rgba(244,241,234,0.35)" }}>{step.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          05 — BIM
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 overflow-hidden" style={{ background: "#111315" }}>
        <div
          className="absolute inset-0 parallax-bg opacity-20"
          style={{ backgroundImage: "url('/images/06-bim-3d.jpg.png')" }}
        />
        <div className="absolute inset-0" style={{ background: "rgba(17,19,21,0.75)" }} />
        <div className="absolute inset-0 bg-eng-grid opacity-20" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left text */}
            <div className="space-y-8">
              <Reveal>
                <p className="eng-label">
                  <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
                  05 / Digital Engineering
                </p>
                <h2 className="eng-heading mt-2">
                  See the Building<br />
                  <span style={{ color: "#B86B45" }}>Before It Exists.</span>
                </h2>
                <div className="w-10 h-[2px] mt-5" style={{ background: "#B86B45" }} />
              </Reveal>
              <Reveal delay={100}>
                <p className="text-base leading-relaxed" style={{ color: "rgba(244,241,234,0.55)" }}>
                  BIM connects geometry, engineering information and project documentation into a
                  coordinated digital model — helping identify design conflicts, communicate decisions
                  and understand the building before construction begins.
                </p>
              </Reveal>

              {/* Layer labels */}
              <Reveal delay={180}>
                <div className="grid grid-cols-2 gap-3">
                  {["ARCHITECTURE","STRUCTURE","MEP","COORDINATION","DOCUMENTATION","BIM 360"].map((label) => (
                    <div key={label} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#B86B45" }} />
                      <span className="font-mono text-xs tracking-widest" style={{ color: "rgba(244,241,234,0.45)" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={240}>
                <Link href="/bim" className="btn-primary inline-flex items-center gap-2">
                  Explore BIM & 3D <ArrowRight size={15} />
                </Link>
              </Reveal>
            </div>

            {/* Right — BIM image with overlay grid */}
            <Reveal delay={120}>
              <div className="relative rounded-2xl overflow-hidden" style={{ height: "420px", border: "1px solid rgba(184,107,69,0.2)" }}>
                <Image src="/images/06-bim-3d.jpg.png" alt="BIM Model" fill className="object-cover img-hover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(17,19,21,0.7) 0%, transparent 60%)" }} />
                {/* Corner label */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded font-mono text-xs tracking-widest"
                  style={{ background: "rgba(184,107,69,0.15)", border: "1px solid rgba(184,107,69,0.3)", color: "#B86B45" }}>
                  BIM MODEL
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-2 flex-wrap">
                    {["Revit","Navisworks","BIM 360"].map(t => <span key={t} className="tag text-[10px]">{t}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          06 — STRUCTURAL
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-28" style={{ background: "#F4F1EA", color: "#202326" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Image */}
            <Reveal>
              <div className="relative rounded-2xl overflow-hidden" style={{ height: "460px", border: "1px solid #D8D4CC" }}>
                <Image src="/images/07-structural-design.jpg.png" alt="Structural Design" fill className="object-cover img-hover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(32,35,38,0.5), transparent 60%)" }} />
                <div className="absolute bottom-4 left-4">
                  <span className="font-mono text-xs tracking-widest px-3 py-1 rounded"
                    style={{ background: "rgba(32,35,38,0.8)", color: "#F4F1EA" }}>STRUCTURAL DESIGN</span>
                </div>
              </div>
            </Reveal>

            {/* Text */}
            <div className="space-y-8">
              <Reveal delay={80}>
                <p className="font-mono text-xs tracking-widest uppercase" style={{ color: "#8F4E2C" }}>
                  <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
                  06 / Structural Thinking
                </p>
                <h2 className="font-extrabold leading-tight tracking-tight mt-2" style={{ fontSize: "clamp(1.8rem,3.2vw,2.8rem)", color: "#202326" }}>
                  Structure Is More<br /><span style={{ color: "#B86B45" }}>Than Numbers.</span>
                </h2>
                <div className="w-10 h-[2px] mt-5" style={{ background: "#B86B45" }} />
                <p className="text-base leading-relaxed" style={{ color: "rgba(32,35,38,0.65)" }}>
                  A good structural system should be safe, efficient, understandable and practical to construct.
                </p>
              </Reveal>

              {/* 3 cards */}
              <div className="space-y-4">
                {[
                  { title:"LOAD",   desc:"Understanding how forces move through the structure." },
                  { title:"SYSTEM", desc:"Selecting appropriate structural systems for the project." },
                  { title:"DETAIL", desc:"Turning engineering calculations into practical construction details." },
                ].map((c, i) => (
                  <Reveal key={c.title} delay={i * 80}>
                    <div className="p-5 rounded-xl flex gap-4 transition-all duration-300 group"
                      style={{ background: "#fff", border: "1px solid #D8D4CC" }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = "#B86B45")}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = "#D8D4CC")}
                    >
                      <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#B86B45" }} />
                      <div>
                        <p className="font-bold text-xs font-mono tracking-widest mb-1" style={{ color: "#B86B45" }}>{c.title}</p>
                        <p className="text-sm leading-relaxed" style={{ color: "rgba(32,35,38,0.6)" }}>{c.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Tools */}
              <Reveal delay={240}>
                <div className="flex flex-wrap gap-2">
                  {["ETABS","STAAD.Pro","AutoCAD","Revit"].map(t => (
                    <span key={t} className="font-mono text-xs tracking-widest px-3 py-1.5 rounded border transition-colors duration-200"
                      style={{ borderColor: "#D8D4CC", color: "rgba(32,35,38,0.55)" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={300}>
                <Link href="/structural" className="inline-flex items-center gap-2 font-semibold text-sm" style={{ color: "#B86B45" }}>
                  Explore Structural Design <ChevronRight size={15} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          07 — VISUALIZATION
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-28" style={{ background: "#111315" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <Reveal>
            <p className="eng-label">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              07 / Visual Communication
            </p>
            <h2 className="eng-heading mt-2">
              Make Technical Ideas<br />
              <span style={{ color: "#B86B45" }}>Easy to Understand.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base" style={{ color: "rgba(244,241,234,0.5)", lineHeight: "1.8" }}>
              Engineering drawings communicate information. 3D visualization communicates experience.
            </p>
          </Reveal>

          {/* Gallery grid */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { img:"/images/01-home-hero.jpg.png",     label:"MATERIAL" },
              { img:"/images/05-projectdetail.jpg.png", label:"SPACE" },
              { img:"/images/04-projects.jpg.png",      label:"FORM" },
              { img:"/images/03-services.jpg.png",      label:"LIGHT" },
              { img:"/images/08-house-planning.jpg.png",label:"DETAIL" },
              { img:"/images/02-about-site.jpg.png",    label:"STRUCTURE" },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="relative rounded-xl overflow-hidden group" style={{ height: i === 0 || i === 5 ? "320px" : "240px" }}>
                  <Image src={item.img} alt={item.label} fill className="object-cover img-hover" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "rgba(184,107,69,0.15)" }} />
                  <div className="absolute bottom-3 left-3">
                    <span className="font-mono text-[10px] tracking-widest px-2 py-1 rounded"
                      style={{ background: "rgba(17,19,21,0.8)", color: "rgba(244,241,234,0.6)" }}>
                      {item.label}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-10 text-center">
              <Link href="/projects" className="btn-outline">
                Explore 3D Work <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          08 — DIGITAL TOOLKIT
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: "#191C1F" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <Reveal>
            <p className="eng-label">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              08 / Digital Toolkit
            </p>
            <h2 className="eng-heading mt-2">
              Tools Behind the <span style={{ color: "#B86B45" }}>Workflow.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { cat:"BIM",           tools:["Revit","Navisworks"],    color:"rgba(184,107,69,0.12)" },
              { cat:"Structural",    tools:["ETABS","STAAD.Pro"],     color:"rgba(96,120,138,0.12)" },
              { cat:"CAD",           tools:["AutoCAD"],               color:"rgba(184,107,69,0.08)" },
              { cat:"Visualization", tools:["Lumion"],                color:"rgba(96,120,138,0.08)" },
              { cat:"Digital",       tools:["AI-Assisted Workflows"], color:"rgba(184,107,69,0.06)" },
            ].map((t, i) => (
              <Reveal key={t.cat} delay={i * 70}>
                <div className="eng-card p-6 rounded-xl text-center space-y-3 group" style={{ background: t.color }}>
                  <p className="font-mono text-xs font-bold tracking-widest uppercase" style={{ color: "#B86B45" }}>{t.cat}</p>
                  <div className="space-y-1.5">
                    {t.tools.map(tool => (
                      <p key={tool} className="text-sm font-medium" style={{ color: "rgba(244,241,234,0.7)" }}>{tool}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          09 — NUMBERS
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-b" style={{ background: "#111315", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <Reveal>
            <p className="eng-label text-center justify-center">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              Engineering, Measured.
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { v: 5,  s: "+", l: "Years of Engineering Experience" },
              { v: 20, s: "+", l: "Projects & Design Studies" },
              { v: 15, s: "+", l: "Building Concepts" },
              { v: 10, s: "+", l: "BIM Models" },
            ].map((s) => (
              <StatCard key={s.l} value={s.v} suffix={s.s} label={s.l} />
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          10 — ABOUT
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-28" style={{ background: "#F4F1EA", color: "#202326" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Text */}
            <div className="space-y-8">
              <Reveal>
                <p className="font-mono text-xs tracking-widest uppercase" style={{ color: "#8F4E2C" }}>
                  <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
                  09 / The Engineer
                </p>
                <h2 className="font-extrabold leading-tight tracking-tight mt-2" style={{ fontSize: "clamp(1.8rem,3.2vw,2.8rem)", color: "#202326" }}>
                  Engineering With a <span style={{ color: "#B86B45" }}>Practical Mindset.</span>
                </h2>
                <div className="w-10 h-[2px] mt-5" style={{ background: "#B86B45" }} />
              </Reveal>

              <Reveal delay={80}>
                <p className="text-base leading-relaxed" style={{ color: "rgba(32,35,38,0.7)" }}>
                  Madhu Sudhan Reddy is a Civil Engineering professional working across building planning,
                  structural design, BIM, 3D visualization and digital engineering workflows.
                </p>
                <p className="mt-3 text-base leading-relaxed" style={{ color: "rgba(32,35,38,0.6)" }}>
                  The focus is simple: create engineering work that looks clear, works logically and can
                  move confidently toward construction.
                </p>
              </Reveal>

              {/* 4 values */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon:<Target size={16}/>,    title:"PRECISION",    desc:"Every dimension and detail has a purpose." },
                  { icon:<CheckCircle size={16}/>, title:"PRACTICALITY", desc:"Design decisions consider real construction conditions." },
                  { icon:<Layers size={16}/>,     title:"COORDINATION", desc:"Different disciplines should work together, not separately." },
                  { icon:<Zap size={16}/>,        title:"CLARITY",      desc:"Technical information should be easy to understand." },
                ].map((v, i) => (
                  <Reveal key={v.title} delay={i * 70}>
                    <div className="p-4 rounded-xl" style={{ background: "#fff", border: "1px solid #D8D4CC" }}>
                      <div className="flex items-center gap-2 mb-2">
                        <span style={{ color: "#B86B45" }}>{v.icon}</span>
                        <p className="font-bold text-xs font-mono tracking-widest" style={{ color: "#B86B45" }}>{v.title}</p>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: "rgba(32,35,38,0.55)" }}>{v.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={280}>
                <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-sm" style={{ color: "#B86B45" }}>
                  More About Me <ChevronRight size={15} />
                </Link>
              </Reveal>
            </div>

            {/* Image */}
            <Reveal delay={100}>
              <div className="relative rounded-2xl overflow-hidden" style={{ height: "520px", border: "1px solid #D8D4CC" }}>
                <Image src="/images/02-about-site.jpg.png" alt="Madhu Sudhan Reddy" fill className="object-cover img-hover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(32,35,38,0.4), transparent 60%)" }} />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl"
                  style={{ background: "rgba(244,241,234,0.92)", backdropFilter: "blur(12px)" }}>
                  <p className="font-bold text-sm" style={{ color: "#202326" }}>Madhu Sudhan Reddy</p>
                  <p className="text-xs font-mono tracking-widest mt-0.5" style={{ color: "#B86B45" }}>Civil Engineer · BIM Specialist</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          11 — WHY WORK WITH ME
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: "#191C1F" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <Reveal>
            <p className="eng-label">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              10 / Value
            </p>
            <h2 className="eng-heading mt-2">
              Not Just a Drawing.<br />
              <span style={{ color: "#B86B45" }}>A Complete Engineering Perspective.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon:<Building2 size={20}/>, title:"Technical Understanding", desc:"Engineering decisions are approached with structural and construction considerations." },
              { icon:<Layers size={20}/>,    title:"Digital Workflow",        desc:"BIM, CAD, visualization and modern tools connect different stages of the project." },
              { icon:<Shield size={20}/>,    title:"Construction Mindset",    desc:"Design decisions are considered with practical execution in mind." },
              { icon:<FileText size={20}/>,  title:"Clear Delivery",          desc:"Drawings, models and visual information are organized for easier communication." },
            ].map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <div className="eng-card p-7 rounded-2xl h-full flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(184,107,69,0.12)", color: "#B86B45" }}>
                    {w.icon}
                  </div>
                  <h3 className="font-bold text-sm" style={{ color: "#F4F1EA" }}>{w.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(244,241,234,0.45)" }}>{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          12 — AI ENGINEERING
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-t" style={{ background: "#111315", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <p className="eng-label">
                <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
                11 / AI-Assisted Engineering
              </p>
              <h2 className="eng-heading mt-2">
                Engineering Meets<br />
                <span style={{ color: "#B86B45" }}>Intelligent Tools.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed" style={{ color: "rgba(244,241,234,0.5)" }}>
                Modern engineering workflows can use AI to help organize information, explore design
                options and improve communication — as a tool that supports engineering, not replaces it.
              </p>
              <Link href="/ai-assistant" className="btn-outline mt-8 inline-flex items-center gap-2">
                🤖 Explore AI Assistant <ArrowRight size={15} />
              </Link>
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title:"Document Assistance", desc:"Find and organize project information faster." },
                { title:"Design Exploration",  desc:"Explore concepts and alternatives during early planning." },
                { title:"Technical Assistance",desc:"Interact with engineering information through a dedicated AI interface." },
                { title:"Project Knowledge",   desc:"Connect project documentation with intelligent search and assistance." },
              ].map((c, i) => (
                <Reveal key={c.title} delay={i * 70}>
                  <div className="eng-card p-5 rounded-xl space-y-2">
                    <p className="font-semibold text-sm" style={{ color: "#F4F1EA" }}>{c.title}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(244,241,234,0.4)" }}>{c.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════════
          13 — FINAL CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/10-contact-footer.jpg.png')" }}
        />
        <div className="absolute inset-0" style={{ background: "rgba(17,19,21,0.82)" }} />
        <div className="absolute inset-0 bg-eng-grid opacity-20" />
        {/* Copper left line */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px]"
          style={{ background: "linear-gradient(to bottom, transparent, #B86B45 30%, #B86B45 70%, transparent)" }} />

        <div className="relative max-w-4xl mx-auto px-6 sm:px-10 lg:px-20 text-center">
          <Reveal>
            <p className="eng-label justify-center">
              <span className="inline-block w-5 h-[1.5px] bg-[#B86B45] mr-2 align-middle" />
              Let&apos;s Build
            </p>
            <h2 className="font-extrabold leading-tight tracking-tight mt-3" style={{ fontSize: "clamp(2rem,4.5vw,3.5rem)", color: "#F4F1EA" }}>
              Have a Project in Mind?
            </h2>
            <p className="mt-6 text-base leading-relaxed max-w-2xl mx-auto" style={{ color: "rgba(244,241,234,0.6)" }}>
              Whether you are planning a residence, developing a commercial building, creating a BIM model
              or looking for structural and visualization support — let&apos;s discuss the project.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Start a Project <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="btn-outline">
                View Projects
              </Link>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-10 font-mono text-xs tracking-[0.2em]" style={{ color: "rgba(244,241,234,0.25)" }}>
              PLANNING · STRUCTURAL DESIGN · BIM · VISUALIZATION · DOCUMENTATION
            </p>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
