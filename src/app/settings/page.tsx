"use client";

import { ExternalLink, KeyRound, RefreshCw, Save, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { DEFAULT_API_KEYS, KEYS, useLocalState, type ApiKeyState } from "@/lib/storage";
import { toast } from "@/components/ui/toaster";

const PROVIDERS = [
  {
    key: "geminiKey" as const,
    label: "Google AI Studio (Gemini 2.5 Flash)",
    description:
      "Powers the Wellness Agent (PHQ-2 / GAD-2 scoring + empathetic Hinglish reply) and the Pattern Agent (1M-token context for weekly insights).",
    href: "https://aistudio.google.com/app/apikey",
    placeholder: "AIza…",
  },
  {
    key: "groqKey" as const,
    label: "Groq Cloud (Llama 3.3 70B)",
    description:
      "Powers the Crisis Triage Agent (sub-second red-flag classification) and the Study Coach Agent (snappy 20-min Pomodoro plans).",
    href: "https://console.groq.com/keys",
    placeholder: "gsk_…",
  },
  {
    key: "hfKey" as const,
    label: "Hugging Face (AI4Bharat IndicBERT — optional)",
    description:
      "Optional: improves Devanagari ↔ Roman-script normalisation. ShantiMitra works fine without this.",
    href: "https://huggingface.co/settings/tokens",
    placeholder: "hf_…",
  },
];

export default function SettingsPage() {
  const [stored, setStored, hydrated] = useLocalState<ApiKeyState>(KEYS.apiKeys, DEFAULT_API_KEYS);
  const [draft, setDraft] = useState<ApiKeyState>(DEFAULT_API_KEYS);

  useEffect(() => {
    if (hydrated) setDraft(stored);
  }, [stored, hydrated]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(stored);

  return (
    <div className="container py-10 max-w-3xl space-y-8">
      <header>
        <Badge tone="brand"><KeyRound size={11} /> Bring-your-own-keys</Badge>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">API key settings</h1>
        <p className="mt-2 text-ink-dim">
          ShantiMitra runs in <b>Demo Mode</b> with a built-in mock orchestrator out of the
          box — every feature works without keys. To switch to live LLMs, paste your free-tier
          keys below. They're stored only in your browser's localStorage and forwarded
          per-request as headers; we never log or persist them server-side.
        </p>
      </header>

      <Card className="p-5 border-emerald-400/20">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-400/10 text-emerald-300"><ShieldCheck size={16} /></span>
          <div className="text-sm">
            <div className="text-ink font-medium">Privacy contract</div>
            <ul className="mt-1.5 space-y-1 text-ink-dim text-[13px]">
              <li>• Keys live only in <code className="rounded bg-white/5 px-1">localStorage["shantimitra_ai.api_keys"]</code>.</li>
              <li>• They're sent as headers (<code className="rounded bg-white/5 px-1">x-user-gemini-key</code>, <code className="rounded bg-white/5 px-1">x-user-groq-key</code>) to the local API route, then directly to the model provider.</li>
              <li>• They are never written to disk, never logged, never committed to git.</li>
            </ul>
          </div>
        </div>
      </Card>

      <section className="space-y-4">
        {PROVIDERS.map((p) => (
          <Card key={p.key} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-sm text-ink font-medium">{p.label}</div>
                <p className="mt-1 text-sm text-ink-dim max-w-xl">{p.description}</p>
                <a className="mt-2 inline-flex items-center gap-1 text-xs text-brand-300 hover:underline" href={p.href} target="_blank" rel="noreferrer">
                  Get a free key <ExternalLink size={11} />
                </a>
              </div>
              <Badge tone={draft[p.key] ? "calm" : "neutral"}>{draft[p.key] ? "configured" : "not set"}</Badge>
            </div>
            <div className="mt-3 flex gap-2">
              <input
                type="password"
                autoComplete="off"
                value={draft[p.key]}
                onChange={(e) => setDraft((d) => ({ ...d, [p.key]: e.target.value }))}
                placeholder={p.placeholder}
                className="flex-1 rounded-xl border border-white/10 bg-bg-soft/60 px-3 py-2 text-sm font-mono outline-none focus:border-brand-400/50"
              />
              <Button
                variant="ghost"
                onClick={() => setDraft((d) => ({ ...d, [p.key]: "" }))}
                disabled={!draft[p.key]}
              >
                Clear
              </Button>
            </div>
          </Card>
        ))}
      </section>

      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={() => {
            setDraft(DEFAULT_API_KEYS);
            setStored(DEFAULT_API_KEYS);
            toast({ title: "Reset to demo mode", body: "Mock orchestrator will be used.", tone: "ok" });
          }}
        >
          <RefreshCw size={14} /> Reset all
        </Button>
        <Button
          disabled={!dirty}
          onClick={() => {
            setStored(draft);
            toast({ title: "API keys saved", body: "Live mode active for configured providers.", tone: "ok" });
          }}
        >
          <Save size={14} /> Save changes
        </Button>
      </div>

      <Card className="p-5">
        <h2 className="font-display text-xl">Why two providers?</h2>
        <p className="mt-2 text-sm text-ink-dim">
          We split the agent fleet across Gemini and Groq for the same reason a real team would:
          Gemini's 1M-token context is unbeatable for the long-history Pattern Agent, while
          Groq's ~700 tokens/sec on Llama 3.3 lets the Crisis Triage classify a message before
          the user finishes scrolling. Either one alone still gives a great experience — both
          unlock the full multi-agent demo.
        </p>
      </Card>
    </div>
  );
}
