"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Home, ArrowRight, CheckCircle } from "lucide-react";
import PageShell from "@/components/PageShell";
import { housePlans } from "@/data/content";

export default function HousePlanningPage() {
  const [active, setActive] = useState(housePlans[1].id); // default 2BHK
  const plan = housePlans.find((h) => h.id === active)!;

  const planViews = [
    { label: "Floor Plan", img: "/images/08-house-planning.jpg.png" },
    { label: "Elevation", img: "/images/04-projects.jpg.png" },
    { label: "Section", img: "/images/06-bim-3d.jpg.png" },
    { label: "3D Exterior", img: "/images/09-ai-civil-assistant.jpg.png" },
    { label: "Room Layout", img: "/images/01-home-hero.jpg.png" },
    { label: "Area Statement", img: "/images/03-services.jpg.png" },
  ];

  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/08-house-planning.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            House Planning
          </div>
          <h1 className="section-heading mt-2">
            Designed for <span className="gradient-text">How You Live.</span>
          </h1>
          <p className="mt-5 text-white/70 max-w-xl text-lg">
            Smart planning focused on natural light, ventilation, circulation
            and efficient use of available space.
          </p>
        </div>
      </section>

      {/* ── Type selector ─────────────────────────────────────────────────── */}
      <section className="py-10 border-b border-white/[0.06] sticky top-16 z-30 bg-[#020818]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {housePlans.map((h) => (
              <button
                key={h.id}
                onClick={() => setActive(h.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold font-mono tracking-wider transition-all
                  ${active === h.id
                    ? "bg-cyan-400 text-[#020818]"
                    : "glass-card text-white/50 hover:text-white hover:border-cyan-400/30"
                  }`}
              >
                {h.type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plan detail ───────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: plan image */}
            <div className="space-y-4">
              <div className="relative h-80 rounded-2xl overflow-hidden glass-card">
                <Image
                  src={plan.image}
                  alt={plan.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="tag">{plan.type}</span>
                  <h2 className="text-white font-bold text-xl mt-1">{plan.title}</h2>
                </div>
              </div>

              {/* Plan views grid */}
              <div className="grid grid-cols-3 gap-3">
                {planViews.slice(0, 3).map((v) => (
                  <div key={v.label} className="relative h-24 rounded-xl overflow-hidden glass-card group">
                    <Image src={v.img} alt={v.label} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-[#020818]/50" />
                    <span className="absolute bottom-1.5 left-2 text-white/60 text-[9px] font-mono">{v.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: details */}
            <div className="space-y-6">
              <div>
                <h2 className="text-white font-bold text-2xl mb-1">{plan.title}</h2>
                <p className="text-cyan-400 font-mono text-sm">{plan.area}</p>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="glass-card p-4 text-center space-y-1">
                  <Bed size={18} className="text-cyan-400 mx-auto" />
                  <p className="text-white font-bold text-xl">{plan.beds}</p>
                  <p className="text-white/40 text-xs">Bedrooms</p>
                </div>
                <div className="glass-card p-4 text-center space-y-1">
                  <Bath size={18} className="text-cyan-400 mx-auto" />
                  <p className="text-white font-bold text-xl">{plan.baths}</p>
                  <p className="text-white/40 text-xs">Bathrooms</p>
                </div>
                <div className="glass-card p-4 text-center space-y-1">
                  <Home size={18} className="text-cyan-400 mx-auto" />
                  <p className="text-white font-bold text-xl">{plan.rooms.length}</p>
                  <p className="text-white/40 text-xs">Spaces</p>
                </div>
              </div>

              {/* Room list */}
              <div className="glass-card p-5 rounded-2xl">
                <h3 className="text-white font-semibold text-sm mb-3">Spaces Included</h3>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  {plan.rooms.map((room) => (
                    <div key={room} className="flex items-center gap-2 text-white/60 text-sm">
                      <CheckCircle size={12} className="text-cyan-400 shrink-0" />
                      {room}
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-white/50 leading-relaxed">{plan.description}</p>

              {/* Deliverables */}
              <div>
                <h3 className="text-white font-semibold text-sm mb-3">Deliverables</h3>
                <div className="flex flex-wrap gap-2">
                  {["Floor Plan", "Elevation", "Section", "3D Exterior", "Room Layout", "Area Statement"].map((d) => (
                    <span key={d} className="tag text-xs">{d}</span>
                  ))}
                </div>
              </div>

              <Link href="/contact" className="btn-primary">
                Get This Plan <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Design principles ─────────────────────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.06] bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            Design Principles
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "☀️", title: "Natural Light", desc: "Oriented for maximum daylight in living spaces" },
              { icon: "💨", title: "Ventilation", desc: "Cross-ventilation through strategic openings" },
              { icon: "🔄", title: "Circulation", desc: "Efficient movement without dead-end corridors" },
              { icon: "📏", title: "Space Efficiency", desc: "Every square foot designed with purpose" },
            ].map((p) => (
              <div key={p.title} className="glass-card-hover p-5 space-y-2">
                <span className="text-2xl">{p.icon}</span>
                <h3 className="text-white font-semibold text-sm">{p.title}</h3>
                <p className="text-white/40 text-xs">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
