"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import { projects } from "@/data/content";

const filters = [
  { id: "all", label: "ALL" },
  { id: "residential", label: "RESIDENTIAL" },
  { id: "commercial", label: "COMMERCIAL" },
  { id: "industrial", label: "INDUSTRIAL" },
  { id: "structural", label: "STRUCTURAL" },
  { id: "bim", label: "BIM" },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <PageShell>
      {/* ── Banner ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/04-projects.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            Portfolio
          </div>
          <h1 className="section-heading mt-2">
            Engineering <span className="gradient-text">Projects</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-xl text-lg">
            A selection of residential, commercial, industrial, structural and BIM projects.
          </p>
        </div>
      </section>

      {/* ── Filters ───────────────────────────────────────────────────────── */}
      <section className="py-8 border-b border-white/[0.06] sticky top-16 z-30 bg-[#020818]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold tracking-widest transition-all duration-200
                  ${active === f.id
                    ? "bg-cyan-400 text-[#020818]"
                    : "glass-card text-white/50 hover:text-white hover:border-cyan-400/30"
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Grid ──────────────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="glass-card-hover group overflow-hidden rounded-2xl"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/80 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="tag text-[10px]">{p.type}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-white font-bold group-hover:text-cyan-400 transition-colors">
                    {p.name}
                  </h3>

                  <div className="grid grid-cols-2 gap-2 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <MapPin size={10} /> {p.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={10} /> {p.year}
                    </span>
                    <span>Area: {p.area}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {p.services.map((s) => (
                      <span key={s} className="tag text-[10px]">{s}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                    <span className="text-white/30 text-xs font-mono">{p.tags.slice(0, 2).join(" · ")}</span>
                    <span className="text-cyan-400 text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Case Study <ArrowRight size={11} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-white/30">
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
