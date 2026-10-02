"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Calendar, Maximize2 } from "lucide-react";
import { projects } from "@/data/content";

const tabs = ["Overview", "Floor Plans", "Elevations", "3D Views", "Structural", "Construction"];

const tabImages: Record<string, string[]> = {
  Overview: [
    "/images/05-projectdetail.jpg.png",
    "/images/07-structural-design.jpg.png",
  ],
  "Floor Plans": [
    "/images/08-house-planning.jpg.png",
    "/images/01-home-hero.jpg.png",
  ],
  Elevations: [
    "/images/04-projects.jpg.png",
    "/images/02-about-site.jpg.png",
  ],
  "3D Views": [
    "/images/09-ai-civil-assistant.jpg.png",
    "/images/03-services.jpg.png",
  ],
  Structural: [
    "/images/06-bim-3d.jpg.png",
    "/images/07-structural-design.jpg.png",
  ],
  Construction: [
    "/images/10-contact-footer.jpg.png",
    "/images/06-bim-3d.jpg.png",
  ],
};

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) notFound();

  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <main className="min-h-screen pt-16">
      {/* ── Hero image ────────────────────────────────────────────────────── */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020818] via-[#020818]/50 to-transparent" />

        {/* Back link */}
        <div className="absolute top-8 left-4 sm:left-8">
          <Link href="/projects" className="btn-ghost glass-card px-4 py-2 text-xs">
            <ArrowLeft size={14} /> Back to Projects
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            <span className="tag mb-3 inline-flex">{project.type}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white">{project.name}</h1>
          </div>
        </div>
      </section>

      {/* ── Meta + Overview ───────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: meta */}
            <div className="space-y-4">
              <h2 className="text-white font-bold text-lg mb-6">Project Details</h2>
              {[
                { label: "Project Type", value: project.type },
                { label: "Location", value: project.location },
                { label: "Area", value: project.area },
                { label: "Year", value: project.year },
                { label: "Design Tools", value: project.tags.join(", ") },
                { label: "Services", value: project.services.join(", ") },
              ].map((item) => (
                <div key={item.label} className="glass-card p-4 rounded-xl">
                  <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-white text-sm font-medium">{item.value}</p>
                </div>
              ))}

              {/* Tags */}
              <div className="glass-card p-4 rounded-xl">
                <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-2">Software</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <span key={t} className="tag text-[10px]">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: overview */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <div className="section-label mb-3">
                  <span className="glow-dot" />
                  Project Overview
                </div>
                <p className="text-white/60 leading-relaxed text-lg">{project.description}</p>
              </div>

              {/* Services rendered */}
              <div>
                <h3 className="text-white font-semibold mb-3">Services Provided</h3>
                <div className="flex flex-wrap gap-2">
                  {project.services.map((s) => (
                    <span key={s} className="px-4 py-2 rounded-xl glass-card text-white/60 text-sm border border-cyan-400/20 hover:border-cyan-400/40 transition-colors">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="glass-card p-5 text-center">
                  <p className="gradient-text font-bold text-xl">{project.area}</p>
                  <p className="text-white/30 text-xs mt-1">Total Area</p>
                </div>
                <div className="glass-card p-5 text-center">
                  <p className="gradient-text font-bold text-xl">{project.year}</p>
                  <p className="text-white/30 text-xs mt-1">Year</p>
                </div>
                <div className="glass-card p-5 text-center">
                  <p className="gradient-text font-bold text-xl">{project.services.length}</p>
                  <p className="text-white/30 text-xs mt-1">Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tabs ──────────────────────────────────────────────────────────── */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab bar */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-white/[0.06] pb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                  ${activeTab === tab
                    ? "bg-cyan-400 text-[#020818]"
                    : "text-white/50 hover:text-white glass-card"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Image gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(tabImages[activeTab] || tabImages["Overview"]).map((img, i) => (
              <div key={i} className="relative h-64 md:h-80 rounded-2xl overflow-hidden glass-card group">
                <Image
                  src={img}
                  alt={`${activeTab} ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/40 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="tag text-[10px]">{activeTab} {i + 1}</span>
                </div>
                <button className="absolute top-3 right-3 w-8 h-8 glass-card rounded-lg flex items-center justify-center text-white/40 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                  <Maximize2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related projects ──────────────────────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-white font-bold text-xl mb-8">More Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects
              .filter((p) => p.id !== project.id)
              .slice(0, 3)
              .map((p) => (
                <Link key={p.id} href={`/projects/${p.id}`} className="glass-card-hover group overflow-hidden rounded-2xl">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/70 to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm group-hover:text-cyan-400 transition-colors">{p.name}</h3>
                    <div className="flex items-center gap-3 mt-1 text-white/30 text-xs">
                      <span className="flex items-center gap-1"><MapPin size={10} />{p.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={10} />{p.year}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
