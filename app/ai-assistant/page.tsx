import { Bot, Sparkles, Cpu, Brain, Zap } from "lucide-react";
import PageShell from "@/components/PageShell";
import { AIChatFull } from "@/components/AIChat";
import { aiSuggestions } from "@/data/content";

const capabilities = [
  { icon: "🏗️", title: "Structural Concepts", desc: "RCC vs steel, load paths, foundation types" },
  { icon: "📐", title: "BIM Guidance", desc: "Revit workflows, clash detection, LOD levels" },
  { icon: "🏠", title: "House Planning", desc: "Layout suggestions, room sizing, vastu" },
  { icon: "📊", title: "Engineering Math", desc: "Load calculations, beam sizing, area estimation" },
  { icon: "📋", title: "Documentation Help", desc: "Drawing types, BOQ format, specifications" },
  { icon: "💬", title: "Client Explanation", desc: "Translate technical concepts for non-engineers" },
];

export default function AIAssistantPage() {
  return (
    <PageShell>
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 parallax-bg"
          style={{ backgroundImage: "url('/images/09-ai-civil-assistant.jpg.png')" }}
        />
        <div className="absolute inset-0 bg-[#020818]/50" />
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-cyan-400/5 blur-3xl" />
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-32">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center animate-pulse-slow">
              <Bot size={26} className="text-cyan-400" />
            </div>
            <div>
              <div className="section-label mb-0">
                <Sparkles size={12} />
                AI-Powered
              </div>
              <h1 className="section-heading">
                AI Civil <span className="gradient-text">Assistant</span>
              </h1>
            </div>
          </div>
          <p className="text-white/70 max-w-xl text-lg">
            Ask anything about civil engineering — structural design, BIM workflows, house planning,
            material selection, or engineering concepts. Powered by AI.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { icon: <Cpu size={12} />, label: "AI Powered" },
              { icon: <Brain size={12} />, label: "Civil Engineering Focused" },
              { icon: <Zap size={12} />, label: "Instant Answers" },
            ].map((f) => (
              <span key={f.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-xs text-white/60">
                <span className="text-cyan-400">{f.icon}</span>
                {f.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chat interface ─────────────────────────────────────────────────── */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Chat (takes 2 cols) */}
            <div className="lg:col-span-2">
              <AIChatFull />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Capabilities */}
              <div className="glass-card p-5 rounded-2xl space-y-4">
                <h3 className="text-white font-semibold text-sm">What I Can Help With</h3>
                <div className="space-y-3">
                  {capabilities.map((c) => (
                    <div key={c.title} className="flex items-start gap-3">
                      <span className="text-lg">{c.icon}</span>
                      <div>
                        <p className="text-white text-xs font-semibold">{c.title}</p>
                        <p className="text-white/40 text-xs">{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* All suggestions */}
              <div className="glass-card p-5 rounded-2xl space-y-3">
                <h3 className="text-white font-semibold text-sm">Example Questions</h3>
                <div className="space-y-2">
                  {aiSuggestions.map((s) => (
                    <p key={s} className="text-white/40 text-xs flex items-start gap-2">
                      <span className="text-cyan-400 mt-0.5">•</span>
                      {s}
                    </p>
                  ))}
                </div>
              </div>

              {/* Note */}
              <div className="glass-card p-5 rounded-2xl border border-cyan-400/10">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={14} className="text-cyan-400" />
                  <h3 className="text-white text-xs font-semibold">Connect to Real AI</h3>
                </div>
                <p className="text-white/40 text-xs leading-relaxed">
                  This assistant currently uses predefined responses. Connect it to OpenAI or another LLM API in{" "}
                  <code className="text-cyan-400 font-mono">components/AIChat.tsx</code> for live answers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
