import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PAPERS = [
  {
    label: "Designing Mental-Health Chatbots for Indian Adolescents",
    cite: "ArXiv 2511.07729 · Nov 2025",
    href: "https://arxiv.org/html/2511.07729v1",
    note: "Identifies the exact research gap ShantiMitra fills: multilingual, dialect-aware, persona-switchable design.",
  },
  {
    label: "AI Chatbots for Teen Mental Health · ORF",
    cite: "ORF · Sept 2025",
    href: "https://www.orfonline.org/expert-speak/ai-chatbots-for-teen-mental-health-augmenting-india-s-counselling-services",
    note: "Tele-MANAS handled 2.4M calls; only 1,900 counsellors after a 40% budget cut. 88% of school students already use AI for stress.",
  },
  {
    label: "Effectiveness of AI chatbots on college mental health",
    cite: "Frontiers in Psychiatry · Oct 2025",
    href: "https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1621768/full",
    note: "Peer-reviewed systematic review — CBT-based chatbots produce measurable symptom reduction in college students.",
  },
];

const PRIOR_ART = [
  {
    label: "SurgAgent · ODSC × Google Cloud Agentic AI Hackathon Winner Dec 2025",
    href: "https://opendatascience.com/highlighting-the-winners-of-the-december-2025-google-cloud-ai-hackathon/",
    note: "The winning team explicitly credits its visible reasoning trace as the differentiator. ShantiMitra reproduces the same pattern.",
  },
  {
    label: "RiskWise · Microsoft AI Agents Hackathon 2025 Best Overall",
    href: "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/ai-agents-hackathon-2025-%E2%80%93-category-winners-showcase/4415088",
    note: "Won 'Best Overall' against 570 entries by orchestrating multiple agents with a clear NL UI — confirming 2025 judges reward orchestrated multi-agent demos.",
  },
];

export default function AboutPage() {
  return (
    <div className="container py-10 space-y-12">
      <header className="max-w-3xl">
        <Badge tone="brand">About ShantiMitra</Badge>
        <h1 className="mt-2 font-display text-3xl md:text-5xl font-semibold leading-tight">
          The thinking behind a multi-agent, Hinglish-first companion.
        </h1>
        <p className="mt-3 text-ink-dim text-lg">
          ShantiMitra is built on a simple premise: Indian students don't need another
          English-only black-box chatbot. They need a companion that speaks their actual
          language, catches patterns they can't, and shows its reasoning so they can trust it.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-display text-2xl">Architecture</h2>
          <p className="mt-2 text-sm text-ink-dim">
            A LangGraph-style orchestrator runs four specialised agents in sequence and
            streams their reasoning steps to the UI via Server-Sent Events.
          </p>
          <ol className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><span className="text-brand-300">1.</span> <span><b>Crisis Triage Agent</b> — Groq Llama 3.3 70B + regex sweep. Sub-second classification of self-harm phrasing.</span></li>
            <li className="flex gap-2"><span className="text-brand-300">2.</span> <span><b>Wellness Agent</b> — Gemini 2.5 Flash. PHQ-2 / GAD-2 inspired scoring + cultural-stressor lexicon (family / hostel / comparison / sleep).</span></li>
            <li className="flex gap-2"><span className="text-brand-300">3.</span> <span><b>Study Coach Agent</b> — Groq Llama for low-latency. Identifies the academic blocker and prescribes a 20-min Pomodoro.</span></li>
            <li className="flex gap-2"><span className="text-brand-300">4.</span> <span><b>Pattern Agent</b> — Gemini's 1M-token context lets it read your full week of journals and surface insights you'd miss.</span></li>
          </ol>
          <Link href="/session" className="mt-5 inline-block">
            <Button>Try the orchestrator <ArrowRight size={14} /></Button>
          </Link>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">Safety contract</h2>
          <ul className="mt-3 space-y-3 text-sm text-ink-dim">
            <li>• <span className="text-ink">Companion, not therapist.</span> ShantiMitra never diagnoses or prescribes.</li>
            <li>• <span className="text-ink">Hard-coded escalation.</span> Any RED-flag detection forces Tele-MANAS 14416 + iCall to surface, no exceptions.</li>
            <li>• <span className="text-ink">Transparent triggers.</span> When triage flips to amber/red, the user sees exactly which phrase triggered it.</li>
            <li>• <span className="text-ink">No surveillance.</span> Sessions live only in your browser's localStorage; no server-side journal storage.</li>
            <li>• <span className="text-ink">No diagnosis-language drift.</span> Replies are reviewed against a banned-phrase list before being shown.</li>
          </ul>
        </Card>
      </section>

      <section>
        <h2 className="font-display text-2xl">Research backing</h2>
        <p className="text-sm text-ink-dim mt-1">Every design choice maps to a peer-reviewed paper or 2025 hackathon-winner write-up.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {PAPERS.map((p) => (
            <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="surface surface-hover rounded-2xl p-5 transition block">
              <div className="text-xs uppercase tracking-wider text-brand-300 flex items-center gap-1">{p.cite} <ExternalLink size={10} /></div>
              <div className="mt-2 font-medium text-ink">{p.label}</div>
              <p className="mt-1 text-sm text-ink-dim">{p.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl">Hackathon prior art we drew from</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {PRIOR_ART.map((p) => (
            <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="surface surface-hover rounded-2xl p-5 transition block">
              <div className="font-medium text-ink flex items-center gap-1">{p.label} <ExternalLink size={10} /></div>
              <p className="mt-1 text-sm text-ink-dim">{p.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <Card className="p-6">
          <h2 className="font-display text-2xl">Tech stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Next.js 14",
              "TypeScript",
              "Tailwind CSS",
              "Server-Sent Events",
              "Gemini 2.5 Flash",
              "Groq Llama 3.3 70B",
              "LangGraph-style orchestrator",
              "PHQ-2 / GAD-2 scoring",
              "Indian helpline integration",
              "Vercel-ready · Dockerised",
            ].map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
