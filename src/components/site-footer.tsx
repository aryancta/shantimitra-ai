import Link from "next/link";
import { ExternalLink, Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-bg/60 mt-16">
      <div className="container py-10 grid gap-8 md:grid-cols-4 text-sm text-ink-dim">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2 font-display text-ink font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
              <Heart size={14} fill="currentColor" />
            </span>
            ShantiMitra AI
          </div>
          <p className="text-ink-mute max-w-md">
            A Hinglish-speaking multi-agent study companion that catches burnout
            before you do — and shows its reasoning every step of the way.
          </p>
          <p className="text-xs text-ink-mute">
            ShantiMitra is a companion, not a therapist. If you are in crisis,
            please call <a href="tel:14416" className="text-brand-300 hover:underline">Tele-MANAS 14416</a> — free, 24×7, in your language.
          </p>
        </div>
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wider text-ink-mute">Product</div>
          <Link href="/session" className="block hover:text-ink">Study Session</Link>
          <Link href="/dashboard" className="block hover:text-ink">Dashboard</Link>
          <Link href="/interventions" className="block hover:text-ink">Interventions</Link>
          <Link href="/settings" className="block hover:text-ink">Settings</Link>
        </div>
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wider text-ink-mute">Research</div>
          <a className="block hover:text-ink" href="https://arxiv.org/html/2511.07729v1" target="_blank" rel="noreferrer">
            ArXiv 2511.07729 <ExternalLink size={11} className="inline" />
          </a>
          <a className="block hover:text-ink" href="https://www.orfonline.org/expert-speak/ai-chatbots-for-teen-mental-health-augmenting-india-s-counselling-services" target="_blank" rel="noreferrer">
            ORF — Tele-MANAS gap <ExternalLink size={11} className="inline" />
          </a>
          <a className="block hover:text-ink" href="https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1621768/full" target="_blank" rel="noreferrer">
            Frontiers in Psychiatry 2025 <ExternalLink size={11} className="inline" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container py-4 text-xs text-ink-mute flex flex-wrap items-center justify-between gap-2">
          <div>Built for AIVENTRA. Free-tier infra only.</div>
          <div>© {new Date().getFullYear()} ShantiMitra AI</div>
        </div>
      </div>
    </footer>
  );
}
