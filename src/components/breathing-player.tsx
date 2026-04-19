"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

const PHASES = [
  { name: "Inhale (saans le)", seconds: 4, color: "from-brand-500 to-sky-400" },
  { name: "Hold (rok)", seconds: 7, color: "from-brand-400 to-amber-300" },
  { name: "Exhale (chhod)", seconds: 8, color: "from-emerald-400 to-brand-400" },
];
const TOTAL_CYCLES = 4;

export function BreathingPlayer() {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].seconds);
  const [cycle, setCycle] = useState(1);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s > 1) return s - 1;
        // advance phase
        setPhaseIdx((idx) => {
          if (idx + 1 < PHASES.length) {
            setSecondsLeft(PHASES[idx + 1].seconds);
            return idx + 1;
          }
          // end of cycle
          if (cycle < TOTAL_CYCLES) {
            setCycle((c) => c + 1);
            setSecondsLeft(PHASES[0].seconds);
            return 0;
          }
          // done
          setRunning(false);
          setDone(true);
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          return idx;
        });
        return s;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [running, cycle]);

  function reset() {
    setRunning(false);
    setPhaseIdx(0);
    setSecondsLeft(PHASES[0].seconds);
    setCycle(1);
    setDone(false);
  }

  const phase = PHASES[phaseIdx];

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative my-4 flex items-center justify-center">
        <div
          className={`h-44 w-44 rounded-full bg-gradient-to-br ${phase.color} opacity-90 ${running ? "animate-breathe-slow" : ""}`}
          style={{ transition: "transform 800ms ease" }}
          aria-hidden
        />
        <div className="absolute inset-0 grid place-items-center">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-white/80">{phase.name}</div>
            <div className="font-display text-5xl text-white tabular-nums">{secondsLeft}</div>
            <div className="text-[11px] text-white/70 mt-1">Cycle {cycle}/{TOTAL_CYCLES}</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-2">
        {!done ? (
          <>
            <Button onClick={() => setRunning((r) => !r)}>
              {running ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {phaseIdx === 0 && cycle === 1 && secondsLeft === PHASES[0].seconds ? "Begin" : "Resume"}</>}
            </Button>
            <Button variant="secondary" onClick={reset}>
              <RotateCcw size={14} /> Reset
            </Button>
          </>
        ) : (
          <div className="space-y-2">
            <div className="text-emerald-300 text-sm">Done. Vagus nerve reset complete.</div>
            <Button variant="secondary" onClick={reset}><RotateCcw size={14} /> Repeat</Button>
          </div>
        )}
      </div>

      <p className="mt-4 text-xs text-ink-mute max-w-sm">
        4-7-8 is a parasympathetic-activating pattern (Andrew Weil, 2015) that calms the
        racing-mind feeling before a mock exam. Do this 1–4 cycles.
      </p>
    </div>
  );
}
