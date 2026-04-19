"use client";

import { useState } from "react";
import { Phone, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HELPLINES, MICRO_INTERVENTIONS } from "@/lib/constants";
import { Modal } from "@/components/ui/modal";
import { BreathingPlayer } from "@/components/breathing-player";
import { ParentModeTranslator } from "@/components/parent-mode-translator";

export default function InterventionsPage() {
  const [breathOpen, setBreathOpen] = useState(false);
  const [parentOpen, setParentOpen] = useState(false);

  return (
    <div className="container py-10 space-y-10">
      <header>
        <Badge tone="brand">Culturally-grounded micro-interventions</Badge>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Things to try in the next 4 minutes.</h1>
        <p className="mt-2 text-ink-dim max-w-2xl">
          Generic 'take a break' doesn't work in a Kota PG at 2am. These interventions are
          tuned to Indian student stressors — family pressure, hostel loneliness, comparison
          culture, and exam anxiety.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {MICRO_INTERVENTIONS.map((m) => (
          <Card key={m.id} className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge tone="brand">{m.tag}</Badge>
                <h3 className="mt-2 font-display text-xl">{m.title}</h3>
                <p className="mt-1 text-sm text-ink-dim">{m.body}</p>
              </div>
              <span className="text-xs text-ink-mute whitespace-nowrap">{m.duration}</span>
            </div>
            <div className="mt-4 flex gap-2">
              {m.id === "478-breathing" ? (
                <Button onClick={() => setBreathOpen(true)}><Wind size={14} /> Start now</Button>
              ) : null}
              {m.id === "parent-script" ? (
                <Button onClick={() => setParentOpen(true)}>Open Parent Mode</Button>
              ) : null}
              {m.id === "comparison-reframe" ? (
                <a href="https://en.wikipedia.org/wiki/Survivorship_bias" target="_blank" rel="noreferrer">
                  <Button variant="secondary">Why this works</Button>
                </a>
              ) : null}
              {m.id === "20-min-revision" ? (
                <a href="/session"><Button variant="secondary">Run a 25-min Pomodoro</Button></a>
              ) : null}
            </div>
          </Card>
        ))}
      </section>

      <section>
        <h2 className="font-display text-2xl mb-3">Real Indian helplines</h2>
        <p className="text-sm text-ink-dim mb-4 max-w-xl">
          Tele-MANAS handled 2.4M calls by July 2025 (ORF). All three numbers below are
          free, confidential, and operated by trained Indian counsellors.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {HELPLINES.map((h) => (
            <Card key={h.name} className="p-5">
              <Badge tone="info">{h.chip}</Badge>
              <h3 className="mt-3 font-display text-xl">{h.name}</h3>
              <div className="text-2xl text-ink mt-1 tabular-nums">{h.number}</div>
              <p className="mt-2 text-sm text-ink-dim">{h.description}</p>
              <a href={h.href} className="mt-4 inline-block">
                <Button><Phone size={14} /> Call now</Button>
              </a>
            </Card>
          ))}
        </div>
      </section>

      <Modal open={breathOpen} onClose={() => setBreathOpen(false)} title="4-7-8 Pranayama"><BreathingPlayer /></Modal>
      <Modal open={parentOpen} onClose={() => setParentOpen(false)} title="Parent Mode Translator" size="lg"><ParentModeTranslator /></Modal>
    </div>
  );
}
