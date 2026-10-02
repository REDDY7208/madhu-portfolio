"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, Sparkles, ChevronDown } from "lucide-react";
import { aiSuggestions } from "@/data/content";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SYSTEM_RESPONSES: Record<string, string> = {
  default:
    "That's a great engineering question! As a civil engineering AI assistant, I can help you with structural design concepts, BIM workflows, floor plan suggestions, material selection, and more. Could you provide more specific details so I can give you a more accurate answer?",
  bim: "BIM (Building Information Modeling) is a digital representation of the physical and functional characteristics of a facility. In Revit, you create a 3D model that contains all the data — geometry, materials, MEP systems, structural elements — which can then be coordinated with Navisworks for clash detection and exported for construction documentation.",
  rcc: "RCC (Reinforced Cement Concrete) design involves calculating loads, designing beams and columns to resist bending and shear, and detailing reinforcement. Key steps: (1) Load calculation — dead load, live load, seismic; (2) Frame analysis using ETABS or STAAD.Pro; (3) Member design per IS 456; (4) Foundation design; (5) Detailing and drawings.",
  steel:
    "Steel structures offer high strength-to-weight ratio, faster construction and flexibility in large spans — ideal for warehouses and industrial buildings. RCC offers better fire resistance, lower maintenance and is preferred for residential and commercial buildings. Steel connections require detailed design; RCC relies on monolithic casting.",
  "floor plan":
    "A good floor plan balances: (1) Efficient circulation — minimize corridor lengths; (2) Natural light — orient living spaces south/east; (3) Zoning — separate private (bedrooms) from public (living, kitchen); (4) Ventilation — cross-ventilation through opposite openings; (5) Structural grid — regular column spacing simplifies design.",
  "2bhk":
    "A typical 2BHK layout for ~950 sq.ft: Entry → Living (180 sqft) + Dining (120 sqft) → Kitchen (90 sqft) | Master Bedroom (150 sqft) with attached bath | Bedroom 2 (120 sqft) with common bath | Balcony off living. Keep service areas (kitchen/toilet) on one side for efficient plumbing. Ensure natural light in all occupied rooms.",
  structural:
    "For structural design, you need: (1) Architectural drawings with dimensions; (2) Soil report (SBC, soil type); (3) Floor plans with load information; (4) Local seismic zone; (5) Wind zone data; (6) Material specifications (concrete grade, steel grade); (7) Intended use and occupancy type. This forms the basis for analysis and design.",
  clash:
    "Clash detection in BIM identifies conflicts between different building systems — structural members penetrating ducts, pipes conflicting with beams, etc. Using Navisworks: (1) Link Revit models (Architecture, Structure, MEP); (2) Run clash detective tests; (3) Review and categorize clashes; (4) Resolve with respective designers; (5) Re-run until zero clashes. This prevents expensive on-site rework.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("bim") || lower.includes("revit") || lower.includes("model")) return SYSTEM_RESPONSES.bim;
  if (lower.includes("rcc") || lower.includes("reinforced")) return SYSTEM_RESPONSES.rcc;
  if (lower.includes("steel") || lower.includes("difference")) return SYSTEM_RESPONSES.steel;
  if (lower.includes("floor plan") || lower.includes("layout")) return SYSTEM_RESPONSES["floor plan"];
  if (lower.includes("2bhk")) return SYSTEM_RESPONSES["2bhk"];
  if (lower.includes("structural design") || lower.includes("information required")) return SYSTEM_RESPONSES.structural;
  if (lower.includes("clash")) return SYSTEM_RESPONSES.clash;
  return SYSTEM_RESPONSES.default;
}

// ── Floating button + chat panel ──────────────────────────────────────────────
export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your AI Civil Engineering Assistant. I can help with structural design concepts, BIM workflows, house planning, and more. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Simulate API delay
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));
    const response = getResponse(text);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: response, timestamp: new Date() },
    ]);
    setLoading(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl
          bg-cyan-400 text-[#020818] font-bold text-sm shadow-cyan
          hover:bg-cyan-300 active:scale-95 transition-all duration-300
          ${open ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        aria-label="Open AI Assistant"
      >
        <Bot size={18} />
        <span>Ask AI</span>
        <Sparkles size={14} className="opacity-70" />
      </button>

      {/* Chat panel */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[340px] sm:w-[380px] transition-all duration-300 origin-bottom-right
          ${open ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"}`}
      >
        <div className="glass-card flex flex-col overflow-hidden" style={{ maxHeight: "560px" }}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/[0.08] bg-cyan-400/5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center">
                <Bot size={16} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">AI Civil Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/40 text-xs">Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              <ChevronDown size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ minHeight: "260px", maxHeight: "320px" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div
                  className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs
                    ${msg.role === "assistant" ? "bg-cyan-400/20 border border-cyan-400/30" : "bg-white/10 border border-white/10"}`}
                >
                  {msg.role === "assistant" ? (
                    <Bot size={13} className="text-cyan-400" />
                  ) : (
                    <User size={13} className="text-white/60" />
                  )}
                </div>
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-sm max-w-[80%] leading-relaxed
                    ${msg.role === "assistant"
                      ? "bg-white/[0.04] border border-white/[0.08] text-white/80"
                      : "bg-cyan-400/15 border border-cyan-400/20 text-white"
                    }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center">
                  <Bot size={13} className="text-cyan-400" />
                </div>
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 py-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 pb-2">
            <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-2">Suggested</p>
            <div className="flex flex-wrap gap-1.5">
              {aiSuggestions.slice(0, 4).map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="px-2.5 py-1 rounded-lg text-xs bg-white/[0.04] border border-white/[0.08]
                    text-white/50 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/[0.08]">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask a question..."
                className="form-input flex-1 text-xs py-2.5"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                className="w-9 h-9 rounded-xl bg-cyan-400 flex items-center justify-center text-[#020818]
                  hover:bg-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed
                  active:scale-95 transition-all shrink-0"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Full-page AI Assistant (used in /ai-assistant route) ──────────────────────
export function AIChatFull() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your AI Civil Engineering Assistant. Ask me anything about structural design, BIM workflows, house planning, material selection, or engineering concepts.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: text, timestamp: new Date() }]);
    setInput("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: getResponse(text), timestamp: new Date() },
    ]);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Messages */}
      <div className="glass-card p-6 mb-4 space-y-4 overflow-y-auto" style={{ minHeight: "400px", maxHeight: "520px" }}>
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div
              className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center
                ${msg.role === "assistant" ? "bg-cyan-400/20 border border-cyan-400/30" : "bg-white/10 border border-white/10"}`}
            >
              {msg.role === "assistant" ? (
                <Bot size={16} className="text-cyan-400" />
              ) : (
                <User size={16} className="text-white/60" />
              )}
            </div>
            <div
              className={`rounded-2xl px-5 py-3.5 text-sm max-w-[82%] leading-relaxed
                ${msg.role === "assistant"
                  ? "bg-white/[0.04] border border-white/[0.08] text-white/80"
                  : "bg-cyan-400/15 border border-cyan-400/20 text-white"
                }`}
            >
              {msg.content}
              <p className="text-white/20 text-[10px] mt-1.5 font-mono">
                {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center">
              <Bot size={16} className="text-cyan-400" />
            </div>
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl px-5 py-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="mb-4">
        <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-3">Suggested Questions</p>
        <div className="flex flex-wrap gap-2">
          {aiSuggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="px-3 py-1.5 rounded-xl text-xs glass-card text-white/50 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
            >
              • {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="glass-card p-4 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
          }}
          placeholder="Ask a civil engineering question..."
          className="form-input flex-1"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading}
          className="px-5 py-3 rounded-xl bg-cyan-400 text-[#020818] font-semibold text-sm
            hover:bg-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed
            active:scale-95 transition-all flex items-center gap-2 shrink-0"
        >
          <Send size={15} />
          Send
        </button>
      </div>
    </div>
  );
}
