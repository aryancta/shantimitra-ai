"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, MessageSquareText, Phone, Sparkles, TimerReset, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { SuggestionAction } from "@/lib/agents/types";
import { Button } from "./ui/button";
import { useState } from "react";
import { Modal } from "./ui/modal";
import { BreathingPlayer } from "./breathing-player";
import { ParentModeTranslator } from "./parent-mode-translator";

const ICONS: Record<SuggestionAction["kind"], React.ReactNode> = {
  breathing: <Wind size={14} />,
  study_plan: <TimerReset size={14} />,
  parent_script: <MessageSquareText size={14} />,
  reframe: <Sparkles size={14} />,
  helpline: <Phone size={14} />,
  pattern_card: <BookOpen size={14} />,
};

export function SuggestionsList({ suggestions }: { suggestions: SuggestionAction[] }) {
  const [breathOpen, setBreathOpen] = useState(false);
  const [parentOpen, setParentOpen] = useState(false);

  if (!suggestions.length) {
    return (
      <Card className="p-4">
        <div className="text-xs uppercase tracking-wider text-ink-mute mb-2">Suggestions</div>
        <div className="rounded-xl border border-dashed border-white/10 p-4 text-center text-sm text-ink-mute">
          The Wellness + Study agents will drop micro-interventions here.
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card className="p-4">
        <div className="text-xs uppercase tracking-wider text-ink-mute mb-3 flex items-center justify-between">
          <span>Micro-interventions</span>
          <Link href="/interventions" className="text-brand-300 hover:underline inline-flex items-center gap-1 normal-case tracking-normal text-[11px]">
            All <ArrowUpRight size={11} />
          </Link>
        </div>
        <div className="space-y-2">
          {suggestions.map((s) => (
            <div key={s.id} className="surface surface-hover rounded-xl p-3 transition">
              <div className="flex items-start gap-2">
                <div className="grid h-6 w-6 place-items-center rounded bg-brand-500/10 text-brand-300 shrink-0 mt-0.5">
                  {ICONS[s.kind]}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-ink">{s.title}</div>
                  <div className="text-[13px] text-ink-dim mt-0.5 leading-snug">{s.body}</div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {s.kind === "breathing" ? (
                      <Button size="sm" variant="secondary" onClick={() => setBreathOpen(true)}>Start 4-7-8</Button>
                    ) : null}
                    {s.kind === "parent_script" ? (
                      <Button size="sm" variant="secondary" onClick={() => setParentOpen(true)}>Open Parent Mode</Button>
                    ) : null}
                    {s.kind === "helpline" ? (
                      <a href="tel:14416"><Button size="sm" variant="primary"><Phone size={12} /> Call 14416</Button></a>
                    ) : null}
                    {s.kind === "pattern_card" ? (
                      <Link href="/dashboard"><Button size="sm" variant="secondary">See pattern</Button></Link>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={breathOpen} onClose={() => setBreathOpen(false)} title="4-7-8 Pranayama" size="md">
        <BreathingPlayer />
      </Modal>

      <Modal open={parentOpen} onClose={() => setParentOpen(false)} title="Parent Mode Translator" size="lg">
        <ParentModeTranslator />
      </Modal>
    </>
  );
}
