import PageShell from "@/components/PageShell";
import { skills } from "@/data/content";

const categories = ["All", "BIM", "Structural", "Drafting", "Civil", "Planning", "Documentation", "3D", "Visualization"];

const categoryColors: Record<string, string> = {
  BIM: "from-cyan-500/20 to-teal-500/20 border-cyan-400/20",
  Structural: "from-blue-500/20 to-indigo-500/20 border-blue-400/20",
  Drafting: "from-violet-500/20 to-purple-500/20 border-violet-400/20",
  Civil: "from-green-500/20 to-emerald-500/20 border-green-400/20",
  Planning: "from-orange-500/20 to-amber-500/20 border-orange-400/20",
  Documentation: "from-yellow-500/20 to-lime-500/20 border-yellow-400/20",
  "3D": "from-pink-500/20 to-rose-500/20 border-pink-400/20",
  Visualization: "from-fuchsia-500/20 to-pink-500/20 border-fuchsia-400/20",
};

export default function SkillsPage() {
  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/09-ai-civil-assistant.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            Technical Skills
          </div>
          <h1 className="section-heading mt-2">
            Skills & <span className="gradient-text">Software</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-xl text-lg">
            Industry-standard tools used across structural design, BIM coordination, visualization and project planning.
          </p>
        </div>
      </section>

      {/* ── Software cards ─────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            Software Proficiency
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {skills.map((skill) => {
              const colorClass = categoryColors[skill.category] || "from-white/5 to-white/2 border-white/10";
              return (
                <div
                  key={skill.name}
                  className={`glass-card-hover p-6 rounded-2xl space-y-4 bg-gradient-to-br ${colorClass} group`}
                >
                  {/* Icon + name */}
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{skill.icon}</span>
                    <div>
                      <h3 className="text-white font-bold text-base group-hover:text-cyan-400 transition-colors">
                        {skill.name}
                      </h3>
                      <span className="tag text-[10px]">{skill.category}</span>
                    </div>
                  </div>

                  {/* Proficiency bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-white/30 text-xs font-mono">Proficiency</span>
                      <span className="text-cyan-400 text-xs font-mono font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-cyan-300 transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>

                  {/* Use-case tags */}
                  <div className="flex flex-wrap gap-1">
                    {skill.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-lg text-[10px] bg-white/[0.04] border border-white/[0.06] text-white/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Category summary ──────────────────────────────────────────────── */}
      <section className="py-16 border-y border-white/[0.06] bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            By Discipline
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { cat: "BIM & Coordination", tools: "Revit, Navisworks, BIM 360", icon: "📐" },
              { cat: "Structural Analysis", tools: "ETABS, STAAD.Pro, SAFE", icon: "🏗️" },
              { cat: "Drafting & Design", tools: "AutoCAD, Civil 3D, SketchUp", icon: "✏️" },
              { cat: "Planning & Docs", tools: "Primavera, MS Project, Excel", icon: "📅" },
            ].map((d) => (
              <div key={d.cat} className="glass-card-hover p-5 space-y-2">
                <span className="text-2xl">{d.icon}</span>
                <h3 className="text-white font-semibold text-sm">{d.cat}</h3>
                <p className="text-white/40 text-xs">{d.tools}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ───────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-8">
            <span className="glow-dot" />
            Certifications
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: "Autodesk Certified Professional", sub: "Revit Architecture", year: "2021", icon: "🏆" },
              { title: "AutoCAD Certified User", sub: "Autodesk Certification Program", year: "2020", icon: "🎖️" },
              { title: "ETABS Structural Analysis", sub: "CSI Computers & Structures", year: "2022", icon: "📜" },
            ].map((cert) => (
              <div key={cert.title} className="glass-card-hover p-6 space-y-3 rounded-2xl">
                <span className="text-3xl">{cert.icon}</span>
                <h3 className="text-white font-semibold">{cert.title}</h3>
                <p className="text-white/50 text-sm">{cert.sub}</p>
                <span className="tag text-[10px]">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
