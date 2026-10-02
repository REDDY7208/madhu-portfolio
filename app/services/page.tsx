import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import PageShell from "@/components/PageShell";
import { services } from "@/data/content";

export default function ServicesPage() {
  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/03-services.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="section-label">
            <span className="glow-dot" />
            What I Offer
          </div>
          <h1 className="section-heading mt-2">
            Engineering <span className="gradient-text">Services</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-xl text-lg">
            End-to-end civil engineering solutions from concept design to construction documentation.
          </p>
        </div>
      </section>

      {/* ── Service cards ──────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.id}
                id={svc.id}
                className="glass-card-hover p-8 rounded-2xl space-y-5 group"
              >
                {/* Icon + title */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} border border-white/10 flex items-center justify-center text-2xl`}>
                  {["🏗️", "📐", "🏠", "📊", "🗓️", "✨"][i]}
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2 group-hover:text-cyan-400 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">{svc.description}</p>
                </div>

                {/* Details list */}
                <ul className="space-y-2">
                  {svc.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-white/60 text-sm">
                      <CheckCircle size={14} className="text-cyan-400 mt-0.5 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>

                {/* Software tags */}
                <div className="pt-2 border-t border-white/[0.06]">
                  <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-2">Software</p>
                  <div className="flex flex-wrap gap-1.5">
                    {svc.software.map((s) => (
                      <span key={s} className="tag text-[10px]">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process strip ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white/[0.01] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label justify-center">
              <span className="glow-dot" />
              How I Work
            </div>
            <h2 className="section-heading">
              My <span className="gradient-text">Process</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: "01", title: "Brief & Requirements", desc: "Understand project scope, site, and goals" },
              { n: "02", title: "Design & Analysis", desc: "Structural analysis, planning, BIM modeling" },
              { n: "03", title: "Documentation", desc: "Drawings, schedules, BOQ, reports" },
              { n: "04", title: "Review & Deliver", desc: "Client review, revisions, final handover" },
            ].map((step) => (
              <div key={step.n} className="glass-card p-6 space-y-3 relative">
                <span className="text-5xl font-bold text-white/[0.04] font-mono absolute top-3 right-4">
                  {step.n}
                </span>
                <p className="text-cyan-400 text-xs font-mono font-bold tracking-widest">{step.n}</p>
                <h3 className="text-white font-semibold text-sm">{step.title}</h3>
                <p className="text-white/40 text-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading mb-4">
            Ready to <span className="gradient-text">Start?</span>
          </h2>
          <p className="text-white/50 mb-8">
            Tell me about your project and I&apos;ll get back to you with a detailed proposal.
          </p>
          <Link href="/contact" className="btn-primary">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
