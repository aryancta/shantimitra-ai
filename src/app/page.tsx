import Link from "next/link";
import { ArrowRight, BrainCircuit, ExternalLink, HeartPulse, Languages, ShieldCheck, Sparkles, TimerReset, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReasoningTracePreview } from "@/components/landing/reasoning-trace-preview";

const STATS = [
  { v: "67%", k: "first-year hostelers report loneliness · NIMHANS 2025" },
  { v: "46%", k: "report clinically significant anxiety · NIMHANS 2025" },
  { v: "88%", k: "Indian school students already turn to AI for stress · ORF 2025" },
];

const FEATURES = [
  {
    icon: <Languages className="text-brand-300" size={18} />,
    title: "Hinglish-first, dialect-aware",
    body: "We don't translate English into Hindi — we meet you in the same code-mix you actually think in.",
  },
  {
    icon: <BrainCircuit className="text-brand-300" size={18} />,
    title: "Multi-agent, not a single black box",
    body: "Wellness · Study Coach · Crisis Triage · Pattern — each with a visible reasoning step on every reply.",
  },
  {
    icon: <ShieldCheck className="text-brand-300" size={18} />,
    title: "Safe escalation to real Indian helplines",
    body: "Tele-MANAS 14416, iCall, Vandrevala — one tap. Not a US 988 placeholder.",
  },
  {
    icon: <TrendingDown className="text-brand-300" size={18} />,
    title: "Pattern-aware across days",
    body: "After 3+ sessions, ShantiMitra spots the trend you can't — like 'you crash every evening after Physics'.",
  },
];

const RESEARCH = [
  {
    href: "https://arxiv.org/html/2511.07729v1",
    label: "ArXiv 2511.07729 (Nov 2025)",
    note: "Indian adolescents need multilingual + dialect-aware mental-health chatbots.",
  },
  {
    href: "https://www.orfonline.org/expert-speak/ai-chatbots-for-teen-mental-health-augmenting-india-s-counselling-services",
    label: "ORF · Sept 2025",
    note: "Tele-MANAS handled 2.4M calls; only 1,900 counsellors after a 40% budget cut.",
  },
  {
    href: "https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1621768/full",
    label: "Frontiers in Psychiatry · Oct 2025",
    note: "CBT-based chatbots produce measurable symptom reduction in college students.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative">
        <div className="container pt-12 md:pt-20 pb-10 md:pb-16 grid gap-10 md:grid-cols-[1.05fr_0.95fr] items-start">
          <div>
            <Badge tone="brand" className="mb-5">
              <Sparkles size={11} /> Built for AIVENTRA · multi-agent track
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
              <span className="tape-underline">Exam ki tension?</span>
              <br />
              Baat karo, patterns dekho.
            </h1>
            <p className="mt-5 text-ink-dim text-lg max-w-xl">
              ShantiMitra is the only AI study buddy that catches your burnout before
              you do — in your own Hinglish — and shows its work so you can trust it
              with the stuff you can't tell your parents.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/session">
                <Button size="lg">
                  Start a Study Session <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="secondary">
                  See a sample week
                </Button>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-ink-mute">
              <Badge tone="calm">No signup</Badge>
              <Badge tone="info">Anonymous</Badge>
              <Badge tone="brand">Free-tier Gemini + Groq</Badge>
              <Badge>Tele-MANAS one-tap</Badge>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl">
              {STATS.map((s) => (
                <div key={s.v} className="surface rounded-xl p-3">
                  <div className="font-display text-2xl text-ink">{s.v}</div>
                  <div className="text-[11px] text-ink-mute leading-snug mt-1">{s.k}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <ReasoningTracePreview />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container py-14 md:py-20">
        <div className="max-w-2xl">
          <Badge tone="brand">What makes it different</Badge>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold leading-tight">
            Not another chatbot. <span className="text-brand-300">A team of 4 agents</span> showing their work.
          </h2>
          <p className="mt-3 text-ink-dim">
            Existing tools (Wysa, AINA, ChatGPT) are single-agent black boxes in
            English. ShantiMitra is multi-agent, Hinglish-first, pattern-aware, and
            wired to real Indian escalation paths.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="surface surface-hover rounded-2xl p-5 transition">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/5">{f.icon}</div>
              <h3 className="mt-4 font-medium text-ink">{f.title}</h3>
              <p className="mt-1 text-sm text-ink-dim">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container py-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <Badge tone="brand">How it works</Badge>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">
              One Pomodoro. Four specialised agents. <br /> Zero black boxes.
            </h2>
            <p className="mt-3 text-ink-dim">
              You journal in whatever Hindi/English mix feels natural. Behind the
              scenes a LangGraph-style orchestrator runs four agents in sequence,
              streaming each step into the Reasoning Trace panel on the right.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/session"><Button>Try a session <ArrowRight size={14} /></Button></Link>
              <Link href="/about"><Button variant="secondary">Read the architecture</Button></Link>
            </div>
          </div>

          <ol className="space-y-3">
            {[
              { icon: <TimerReset size={14} />, t: "1 · You journal", b: "Type or paste a few Hinglish lines about how you feel right now. A 25-min Pomodoro starts in the background." },
              { icon: <ShieldCheck size={14} />, t: "2 · Crisis Triage Agent (Groq, ~250ms)", b: "Regex + Llama 3.3 sweep your text for self-harm phrasing. Surfaces Tele-MANAS only when warranted." },
              { icon: <HeartPulse size={14} />, t: "3 · Wellness Agent (Gemini 2.5 Flash)", b: "Scores PHQ-2 / GAD-2 inspired signals + Indian-specific stressors (family, hostel, comparison) and replies in your register." },
              { icon: <BrainCircuit size={14} />, t: "4 · Study Coach Agent (Groq Llama)", b: "Identifies the actual academic blocker and prescribes a 20-minute single-concept Pomodoro plan." },
              { icon: <TrendingDown size={14} />, t: "5 · Pattern Agent (Gemini, 1M context)", b: "Reads your last week of journals and surfaces a pattern card you'd never spot yourself." },
            ].map((s, i) => (
              <li key={i} className="surface rounded-xl p-4 flex gap-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-500/10 text-brand-300">{s.icon}</div>
                <div>
                  <div className="font-medium text-ink text-sm">{s.t}</div>
                  <div className="text-sm text-ink-dim mt-1">{s.b}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RESEARCH */}
      <section className="container py-14 md:py-20">
        <div className="max-w-2xl">
          <Badge tone="brand">Grounded in research</Badge>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">
            Every design choice has a paper behind it.
          </h2>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {RESEARCH.map((r) => (
            <a
              key={r.href}
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="surface surface-hover rounded-2xl p-5 block transition"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-brand-300">
                {r.label} <ExternalLink size={11} />
              </div>
              <p className="mt-3 text-sm text-ink-dim">{r.note}</p>
            </a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-24">
        <div className="surface rounded-2xl p-8 md:p-10 grid md:grid-cols-[1fr_auto] items-center gap-6 shadow-glow">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold">Ready to journal?</h3>
            <p className="mt-2 text-ink-dim">
              No signup. No diagnosis. Just a calmer 25 minutes — with a transparent
              AI showing exactly why it's saying what it's saying.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/session"><Button size="lg">Start now <ArrowRight size={16} /></Button></Link>
            <Link href="/settings"><Button size="lg" variant="secondary">Add API keys</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
