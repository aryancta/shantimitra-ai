"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BrainCircuit, ChevronRight, Clock3, Loader2, Pause, Play, RotateCcw, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn, formatTime, shortTime } from "@/lib/utils";
import { getStoredApiKeys, useLocalState, KEYS } from "@/lib/storage";
import type { AgentResponse, JournalEntry, ReasoningStep, SessionRecord, SuggestionAction } from "@/lib/agents/types";
import { buildSeedSessions, flattenHistoryText } from "@/lib/seed";
import { SAMPLE_JOURNAL_PROMPTS } from "@/lib/constants";
import { CrisisCard } from "@/components/crisis-card";
import { SuggestionsList } from "@/components/suggestions-list";
import { ReasoningTracePanel } from "@/components/reasoning-trace-panel";
import { toast } from "@/components/ui/toaster";

interface ChatMessage {
  id: string;
  role: "user" | "agent";
  text: string;
  ts: number;
  response?: AgentResponse;
}

export default function SessionPage() {
  const [sessions, setSessions, hydrated] = useLocalState<SessionRecord[]>(KEYS.sessions, buildSeedSessions());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [steps, setSteps] = useState<ReasoningStep[]>([]);
  const [suggestions, setSuggestions] = useState<SuggestionAction[]>([]);
  const [latestResponse, setLatestResponse] = useState<AgentResponse | null>(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [activeSession, setActiveSession] = useState<SessionRecord | null>(null);
  const [pomodoroSec, setPomodoroSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Autoscroll chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, steps.length, busy]);

  // Pomodoro tick
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setPomodoroSec((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setRunning(false);
          if (mode === "focus") {
            toast({ title: "Focus block done — 5 min break.", body: "Stand up, paani piyo, eyes off screen." , tone: "ok" });
            setMode("break");
            return 5 * 60;
          }
          toast({ title: "Break done!", body: "Wapas focus mode mein." });
          setMode("focus");
          return 25 * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode]);

  // Start session container on first message if needed
  useEffect(() => {
    if (!activeSession && hydrated) {
      const fresh: SessionRecord = {
        id: `s_${Date.now()}`,
        startedAt: Date.now(),
        pomodoroMinutes: 25,
        entries: [],
      };
      setActiveSession(fresh);
    }
  }, [activeSession, hydrated]);

  const allHistoryText = useMemo(() => flattenHistoryText(sessions), [sessions]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;

    const userMsg: ChatMessage = { id: `m_${Date.now()}`, role: "user", text, ts: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBusy(true);
    setSteps([]);
    setSuggestions([]);
    if (!running && mode === "focus" && pomodoroSec === 25 * 60) {
      setRunning(true);
    }

    const apiKeys = getStoredApiKeys();
    let res: Response;
    try {
      res = await fetch("/api/agents/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKeys.geminiKey ? { "x-user-gemini-key": apiKeys.geminiKey } : {}),
          ...(apiKeys.groqKey ? { "x-user-groq-key": apiKeys.groqKey } : {}),
        },
        body: JSON.stringify({ input: text, history: allHistoryText.slice(-10) }),
      });
    } catch (e) {
      setBusy(false);
      toast({ title: "Network error", body: "Could not reach the orchestrator. Showing demo mode response.", tone: "error" });
      return;
    }

    if (!res.ok || !res.body) {
      setBusy(false);
      toast({ title: "Orchestrator error", body: `HTTP ${res.status}`, tone: "error" });
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    let lastResponse: AgentResponse | null = null;
    const collectedSteps: ReasoningStep[] = [];
    const collectedSugs: SuggestionAction[] = [];

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const events = buf.split("\n\n");
      buf = events.pop() || "";
      for (const evt of events) {
        const trimmed = evt.replace(/^data:\s*/, "").trim();
        if (!trimmed) continue;
        try {
          const obj = JSON.parse(trimmed);
          if (obj.type === "step") {
            collectedSteps.push(obj.step);
            setSteps([...collectedSteps]);
          } else if (obj.type === "suggestion") {
            collectedSugs.push(obj.suggestion);
            setSuggestions([...collectedSugs]);
          } else if (obj.type === "reply") {
            lastResponse = {
              reply: obj.reply,
              reasoning: collectedSteps,
              suggestions: collectedSugs,
              scores: obj.scores,
              crisis: obj.crisis,
              stressors: obj.stressors,
              meta: obj.meta,
            };
            setLatestResponse(lastResponse);
            setMessages((prev) => [
              ...prev,
              { id: `m_${Date.now()}_a`, role: "agent", text: obj.reply, ts: Date.now(), response: lastResponse! },
            ]);
            if (obj.crisis?.level === "red") {
              toast({ title: "Crisis Triage flagged RED", body: "Tele-MANAS 14416 surfaced.", tone: "error" });
            } else if (obj.crisis?.level === "amber") {
              toast({ title: "Crisis Triage: AMBER", body: "Helpline available, no pressure.", tone: "warn" });
            }
          } else if (obj.type === "done") {
            // commit to session storage
            if (lastResponse && activeSession) {
              const entry: JournalEntry = {
                id: `e_${Date.now()}`,
                text,
                ts: Date.now(),
                agentResponse: lastResponse,
              };
              const updated = { ...activeSession, entries: [...activeSession.entries, entry] };
              setActiveSession(updated);
              setSessions((prev) => {
                const filtered = prev.filter((s) => s.id !== updated.id);
                return [updated, ...filtered].slice(0, 30);
              });
            }
          } else if (obj.type === "error") {
            toast({ title: "Agent error", body: obj.message, tone: "error" });
          }
        } catch {
          // ignore parse errors on partial chunks
        }
      }
    }

    setBusy(false);
  }

  function endSession() {
    if (!activeSession) return;
    const ended: SessionRecord = { ...activeSession, endedAt: Date.now() };
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== ended.id);
      return [ended, ...filtered].slice(0, 30);
    });
    setActiveSession(null);
    setMessages([]);
    setSteps([]);
    setSuggestions([]);
    setLatestResponse(null);
    setPomodoroSec(25 * 60);
    setRunning(false);
    setMode("focus");
    toast({ title: "Session saved", body: "Check the Dashboard for your weekly pattern.", tone: "ok" });
  }

  return (
    <div className="container py-6 md:py-10">
      <div className="grid gap-6 md:gap-8 md:grid-cols-[1.4fr_1fr]">
        {/* LEFT: chat + composer */}
        <section className="space-y-4">
          {/* Pomodoro bar */}
          <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={cn("grid h-12 w-12 place-items-center rounded-xl border", running ? "border-brand-400/50 text-brand-300 bg-brand-500/10 animate-pulse-ring" : "border-white/10 text-ink-dim")}>
                <Clock3 size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-ink-mute">{mode === "focus" ? "Focus block" : "Break"}</div>
                <div className="font-display text-2xl tabular-nums">{formatTime(pomodoroSec)}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="secondary" onClick={() => setRunning((r) => !r)}>
                {running ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {pomodoroSec === 25 * 60 ? "Start" : "Resume"}</>}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => { setRunning(false); setPomodoroSec(mode === "focus" ? 25 * 60 : 5 * 60); }}>
                <RotateCcw size={14} /> Reset
              </Button>
              <Button size="sm" variant="outline" onClick={endSession} disabled={!activeSession || activeSession.entries.length === 0}>
                End & save
              </Button>
            </div>
          </Card>

          {/* Chat surface */}
          <Card className="min-h-[60vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <div className="flex items-center gap-2 text-sm">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-500/10 text-brand-300">
                  <Sparkles size={14} />
                </span>
                <div className="leading-tight">
                  <div className="text-ink font-medium">Hinglish Journal</div>
                  <div className="text-[11px] text-ink-mute">Anonymous · stored only in your browser</div>
                </div>
              </div>
              <Badge tone="brand">Multi-agent</Badge>
            </div>

            <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-3">
              {messages.length === 0 ? (
                <EmptyChat onPick={(p) => setInput(p)} />
              ) : (
                messages.map((m) => <MessageBubble key={m.id} m={m} />)
              )}
              {busy ? (
                <div className="flex items-center gap-2 text-sm text-ink-mute animate-fade-in">
                  <Loader2 size={14} className="animate-spin" />
                  Agents reasoning… check the trace panel →
                </div>
              ) : null}
              <div ref={chatBottomRef} />
            </div>

            {/* Composer */}
            <div className="border-t border-white/5 p-3">
              <div className="rounded-xl border border-white/10 bg-bg-soft/60 focus-within:border-brand-400/50 transition">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={3}
                  placeholder="aaj kaisa feel ho raha hai? Roman script, Devanagari, ya mix — jo bhi natural lage…"
                  className="w-full resize-none bg-transparent p-3 text-[15px] outline-none placeholder:text-ink-mute"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault();
                      send();
                    }
                  }}
                />
                <div className="flex items-center justify-between gap-2 px-3 pb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_JOURNAL_PROMPTS.slice(0, 2).map((p) => (
                      <button
                        key={p}
                        onClick={() => setInput(p)}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-ink-dim hover:bg-white/5 hover:text-ink"
                      >
                        try: {p.slice(0, 40)}…
                      </button>
                    ))}
                  </div>
                  <Button onClick={send} disabled={busy || input.trim().length === 0}>
                    {busy ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                    Send
                  </Button>
                </div>
              </div>
              <div className="mt-2 text-[11px] text-ink-mute">
                Tip: ⌘/Ctrl + Enter to send. ShantiMitra is a companion, not a therapist —
                if you're in crisis, please call <a href="tel:14416" className="text-brand-300">Tele-MANAS 14416</a>.
              </div>
            </div>
          </Card>
        </section>

        {/* RIGHT: trace + suggestions */}
        <aside className="space-y-4">
          {latestResponse?.crisis?.level && latestResponse.crisis.level !== "green" ? (
            <CrisisCard
              level={latestResponse.crisis.level}
              triggers={latestResponse.crisis.triggers}
              explanation={latestResponse.crisis.explanation}
            />
          ) : null}

          <ReasoningTracePanel
            steps={steps.length ? steps : latestResponse?.reasoning ?? []}
            scores={latestResponse?.scores}
            stressors={latestResponse?.stressors}
            mode={latestResponse?.meta?.mode}
            model={latestResponse?.meta?.model}
            crisisLevel={latestResponse?.crisis.level}
            busy={busy}
          />

          <SuggestionsList suggestions={suggestions.length ? suggestions : latestResponse?.suggestions ?? []} />
        </aside>
      </div>
    </div>
  );
}

function MessageBubble({ m }: { m: ChatMessage }) {
  const isUser = m.role === "user";
  return (
    <div className={cn("flex gap-3 animate-fade-in", isUser ? "justify-end" : "justify-start")}>
      {!isUser ? (
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
          <Sparkles size={14} />
        </div>
      ) : null}
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
          isUser
            ? "bg-brand-500 text-white rounded-tr-sm"
            : "bg-bg-soft border border-white/5 text-ink rounded-tl-sm",
        )}
      >
        {m.text}
        <div className={cn("mt-1 text-[10px] opacity-70", isUser ? "text-white/80 text-right" : "text-ink-mute")}>
          {shortTime(m.ts)}
        </div>
      </div>
    </div>
  );
}

function EmptyChat({ onPick }: { onPick: (p: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-300 mb-3">
        <BrainCircuit size={20} />
      </div>
      <h3 className="font-display text-lg text-ink">Bata, kya chal raha hai?</h3>
      <p className="mt-1 text-sm text-ink-dim max-w-md">
        Type kar — Roman, Devanagari, ya mix. The four agents will react in seconds and you'll
        see exactly what each one picked up on, on the right.
      </p>
      <div className="mt-5 grid gap-2 w-full max-w-md">
        {SAMPLE_JOURNAL_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => onPick(p)}
            className="surface surface-hover rounded-xl px-3 py-2 text-left text-sm text-ink-dim transition flex items-center justify-between"
          >
            <span className="truncate pr-2">{p}</span>
            <ChevronRight size={14} className="text-ink-mute shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
