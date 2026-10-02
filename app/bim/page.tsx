import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, GitMerge, AlertTriangle, FileText, CheckCircle } from "lucide-react";
import PageShell from "@/components/PageShell";
import { bimWorkflow } from "@/data/content";

const workflowIcons: Record<string, React.ReactNode> = {
  Box: <Box size={22} className="text-cyan-400" />,
  GitMerge: <GitMerge size={22} className="text-cyan-400" />,
  AlertTriangle: <AlertTriangle size={22} className="text-cyan-400" />,
  FileText: <FileText size={22} className="text-cyan-400" />,
  CheckCircle: <CheckCircle size={22} className="text-cyan-400" />,
};

const bimGallery = [
  { label: "Revit Model", img: "/images/06-bim-3d.jpg.png" },
  { label: "Structural Model", img: "/images/07-structural-design.jpg.png" },
  { label: "MEP Coordination", img: "/images/05-projectdetail.jpg.png" },
  { label: "Clash Detection", img: "/images/04-projects.jpg.png" },
  { label: "3D Walkthrough", img: "/images/09-ai-civil-assistant.jpg.png" },
  { label: "Construction Docs", img: "/images/10-contact-footer.jpg.png" },
];

export default function BIMPage() {
  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/06-bim-3d.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            BIM & 3D
          </div>
          <h1 className="section-heading mt-2 max-w-2xl">
            See the Building <span className="gradient-text">Before It Is Built.</span>
          </h1>
          <p className="mt-5 text-white/70 max-w-xl text-lg leading-relaxed">
            Full BIM coordination — from Revit modeling through clash detection to
            construction-ready documentation.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/projects?cat=bim" className="btn-primary">
              View BIM Projects <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline">Get a Quote</Link>
          </div>
        </div>
      </section>

      {/* ── Workflow ──────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              Process
            </div>
            <h2 className="section-heading">
              BIM <span className="gradient-text">Workflow</span>
            </h2>
          </div>

          {/* Vertical workflow on mobile, horizontal on desktop */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {bimWorkflow.map((step, i) => (
                <div key={step.step} className="flex flex-col items-center text-center space-y-3 relative">
                  {/* Circle */}
                  <div className="w-20 h-20 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex flex-col items-center justify-center gap-1 relative z-10">
                    {workflowIcons[step.icon]}
                    <span className="text-cyan-400 text-[10px] font-mono font-bold">{step.step}</span>
                  </div>

                  {/* Arrow (between steps) */}
                  {i < bimWorkflow.length - 1 && (
                    <div className="lg:hidden text-cyan-400/30 text-xl">↓</div>
                  )}

                  <div>
                    <p className="text-white font-bold text-sm">{step.title}</p>
                    <p className="text-white/40 text-xs mt-1">{step.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Capabilities ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-white/[0.01] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            Capabilities
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { icon: "🏗️", title: "Revit Architecture", desc: "Full architectural models" },
              { icon: "⚙️", title: "Revit Structure", desc: "Structural BIM models" },
              { icon: "🔧", title: "MEP Coordination", desc: "Mechanical, electrical, plumbing" },
              { icon: "🔍", title: "Clash Detection", desc: "Navisworks clash tests" },
              { icon: "📋", title: "Drawing Generation", desc: "Plans, sections, schedules" },
              { icon: "☁️", title: "BIM 360", desc: "Cloud collaboration" },
              { icon: "🎬", title: "4D Simulation", desc: "Construction sequence" },
              { icon: "📐", title: "LOD 300/400", desc: "Detailed model delivery" },
            ].map((cap) => (
              <div key={cap.title} className="glass-card-hover p-5 space-y-1.5">
                <span className="text-2xl">{cap.icon}</span>
                <h3 className="text-white font-semibold text-sm">{cap.title}</h3>
                <p className="text-white/40 text-xs">{cap.desc}</p>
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
            BIM Gallery
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {bimGallery.map((item) => (
              <div key={item.label} className="relative h-48 md:h-60 rounded-2xl overflow-hidden glass-card group">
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
