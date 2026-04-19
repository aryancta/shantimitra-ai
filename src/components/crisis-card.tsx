"use client";

import { Phone, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HELPLINES } from "@/lib/constants";
import type { CrisisLevel } from "@/lib/agents/types";
import { cn } from "@/lib/utils";

interface Props {
  level: CrisisLevel;
  triggers: string[];
  explanation: string;
}

export function CrisisCard({ level, triggers, explanation }: Props) {
  const isRed = level === "red";
  return (
    <Card
      className={cn(
        "border",
        isRed ? "border-rose-400/40 shadow-[0_0_0_1px_rgba(244,63,94,0.25)]" : "border-amber-400/30",
      )}
    >
      <div className="p-4 border-b border-white/5 flex items-center gap-2">
        <span className={cn("grid h-7 w-7 place-items-center rounded-md", isRed ? "bg-rose-500/15 text-rose-300" : "bg-amber-400/15 text-amber-300")}>
          <ShieldAlert size={14} />
        </span>
        <div className="leading-tight">
          <div className="text-sm font-medium text-ink">Crisis Triage · {isRed ? "RED" : "AMBER"}</div>
          <div className="text-[11px] text-ink-mute">Indian helplines · one-tap call</div>
        </div>
        <Badge tone={isRed ? "danger" : "warn"} className="ml-auto">{level.toUpperCase()}</Badge>
      </div>
      <div className="p-4 space-y-3">
        <p className="text-sm text-ink-dim">{explanation}</p>
        {triggers.length ? (
          <div className="flex flex-wrap gap-1.5">
            {triggers.map((t) => (
              <span key={t} className="rounded-md border border-white/10 bg-bg/50 px-2 py-0.5 text-[11px] text-ink-mute">
                "{t}"
              </span>
            ))}
          </div>
        ) : null}
        <div className="grid gap-2">
          {HELPLINES.map((h) => (
            <a key={h.name} href={h.href} className="surface surface-hover rounded-xl p-3 flex items-center justify-between transition">
              <div>
                <div className="text-sm font-medium text-ink">{h.name} · {h.number}</div>
                <div className="text-[11px] text-ink-mute mt-0.5">{h.chip}</div>
                <div className="text-xs text-ink-dim mt-1">{h.description}</div>
              </div>
              <Button size="sm" variant="primary"><Phone size={12} /> Call</Button>
            </a>
          ))}
        </div>
      </div>
    </Card>
  );
}
