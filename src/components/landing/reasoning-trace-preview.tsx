"use client";

import { Activity, BrainCircuit, HeartPulse, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const STEPS = [
  {
    icon: <ShieldCheck size={12} />,
    agent: "Crisis Triage · Groq Llama 3.3",
    tone: "calm",
    signal: "GREEN — no escalation",
    detail: "No red-flag phrasing. Standing by.",
  },
  {
    icon: <HeartPulse size={12} />,
    agent: "Wellness · Gemini 2.5 Flash",
    tone: "brand",
    signal: "PHQ-2: 4/6 · GAD-2: 3/6 · Burnout: 58/100",
    detail: "Stressors flagged: family_pressure, sleep_deprivation, comparison.",
  },
  {
    icon: <BrainCircuit size={12} />,
    agent: "Study Coach · Groq Llama",
    tone: "info",
    signal: "Topic guess: Physics (rotation)",
    detail: "Prescribing 20-min single-concept Pomodoro: 1 NCERT example + 1 PYQ.",
  },
  {
    icon: <Activity size={12} />,
    agent: "Pattern · Gemini (1M ctx)",
    tone: "warn",
    signal: "4-day rolling pattern",
    detail: "Evening Physics → low mood transitions in last 3 sessions.",
  },
] as const;

export function ReasoningTracePreview() {
  return (
    <div className="relative">
      <div className="surface rounded-2xl p-4 md:p-5 shadow-glow">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-500/10 text-brand-300">
              <BrainCircuit size={14} />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-medium text-ink">Reasoning Trace</div>
              <div className="text-[11px] text-ink-mute">Live · streaming via SSE</div>
            </div>
          </div>
          <Badge tone="calm" className="dot-pulse">live</Badge>
        </div>

        <div className="mt-4 space-y-2">
          {STEPS.map((s, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/5 p-3 bg-bg-soft/60 animate-fade-in"
              style={{ animationDelay: `${150 * i}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-ink-dim">
                  <span className="grid h-5 w-5 place-items-center rounded bg-white/5 text-ink">{s.icon}</span>
                  {s.agent}
                </div>
                <Badge tone={s.tone as "calm" | "brand" | "info" | "warn"}>{s.signal}</Badge>
              </div>
              <div className="mt-2 text-[13px] text-ink leading-snug">{s.detail}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-3 text-[13px] text-emerald-200/90">
          <div className="text-emerald-300 text-xs uppercase tracking-wider mb-1">Reply</div>
          Yaar, ghar wali baat sun ke samajh aata hai — woh pressure asli hota
          hai. Pehle 4-min pranayama, phir ek 20-min Physics block. Sirf rotation,
          aur kuch nahi. Mai yahin hoon.
        </div>
      </div>

      <div className="absolute -inset-x-6 -bottom-6 -z-10 h-32 rounded-full bg-brand-500/20 blur-3xl" aria-hidden />
    </div>
  );
}
