"use client";

import { Activity, BrainCircuit, HeartPulse, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { CrisisLevel, ReasoningStep } from "@/lib/agents/types";
import { cn, shortTime } from "@/lib/utils";

const AGENT_META: Record<ReasoningStep["agent"], { label: string; icon: React.ReactNode; tone: "calm" | "brand" | "info" | "warn" }> = {
  crisis_triage: { label: "Crisis Triage", icon: <ShieldCheck size={12} />, tone: "calm" },
  wellness: { label: "Wellness", icon: <HeartPulse size={12} />, tone: "brand" },
  study_coach: { label: "Study Coach", icon: <BrainCircuit size={12} />, tone: "info" },
  pattern: { label: "Pattern", icon: <Activity size={12} />, tone: "warn" },
};

interface Props {
  steps: ReasoningStep[];
  scores?: { phq2: number; gad2: number; burnout: number };
  stressors?: string[];
  mode?: "live" | "mock";
  model?: string;
  crisisLevel?: CrisisLevel;
  busy?: boolean;
}

export function ReasoningTracePanel({ steps, scores, stressors, mode, model, crisisLevel, busy }: Props) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-500/10 text-brand-300">
            <BrainCircuit size={14} />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-ink">Reasoning Trace</div>
            <div className="text-[11px] text-ink-mute">
              {mode === "live" ? `Live · ${model}` : "Demo mode · mock orchestrator"}
            </div>
          </div>
        </div>
        <Badge tone={busy ? "info" : "calm"} className={cn(busy && "dot-pulse")}>
          {busy ? "streaming" : "idle"}
        </Badge>
      </div>

      <div className="p-3 space-y-2 min-h-[140px]">
        {steps.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 p-4 text-center text-sm text-ink-mute">
            No trace yet. <br />
            <span className="text-ink-dim">Send a journal entry to wake the four agents.</span>
          </div>
        ) : (
          steps.map((s, i) => {
            const meta = AGENT_META[s.agent];
            return (
              <div
                key={s.id}
                className="rounded-xl border border-white/5 bg-bg-soft/60 p-3 animate-trace-flash"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-ink-dim">
                    <span className="grid h-5 w-5 place-items-center rounded bg-white/5 text-ink">{meta.icon}</span>
                    {meta.label}
                  </div>
                  <Badge tone={meta.tone}>{s.signal}</Badge>
                </div>
                <div className="mt-2 text-[13px] text-ink leading-snug">{s.detail}</div>
                {s.evidence && s.evidence.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {s.evidence.map((e) => (
                      <span key={e} className="rounded-md border border-white/10 bg-bg/40 px-1.5 py-0.5 text-[10px] text-ink-mute">
                        {e}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="mt-2 text-[10px] text-ink-mute">{shortTime(s.ts)}</div>
              </div>
            );
          })
        )}
      </div>

      {scores ? (
        <div className="border-t border-white/5 p-4 grid grid-cols-3 gap-3">
          <ScorePill label="PHQ-2" value={scores.phq2} max={6} />
          <ScorePill label="GAD-2" value={scores.gad2} max={6} />
          <ScorePill label="Burnout" value={scores.burnout} max={100} />
        </div>
      ) : null}

      {stressors && stressors.length > 0 ? (
        <div className="border-t border-white/5 p-4">
          <div className="text-xs uppercase tracking-wider text-ink-mute mb-2 flex items-center gap-1">
            <Zap size={11} /> Cultural stressors flagged
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stressors.map((s) => (
              <Badge key={s} tone="brand">{s.replace(/_/g, " ")}</Badge>
            ))}
          </div>
        </div>
      ) : null}

      {crisisLevel ? (
        <div className="border-t border-white/5 p-4 text-xs flex items-center gap-2 text-ink-mute">
          <Sparkles size={12} className="text-brand-300" />
          Triage: <Badge tone={crisisLevel === "red" ? "danger" : crisisLevel === "amber" ? "warn" : "calm"}>{crisisLevel.toUpperCase()}</Badge>
        </div>
      ) : null}
    </Card>
  );
}

function ScorePill({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.max(2, Math.min(100, (value / max) * 100));
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] text-ink-mute uppercase tracking-wider">
        <span>{label}</span>
        <span className="text-ink-dim">{value}/{max}</span>
      </div>
      <div className="mt-1 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-warm"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
