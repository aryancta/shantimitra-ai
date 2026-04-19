# ShantiMitra AI

> **A Hinglish-speaking multi-agent study companion that spots burnout before it breaks you — and shows its reasoning every step.**

Built for **AIVENTRA**. Free-tier infra only. Anonymous, no signup, real Indian helplines.

![ShantiMitra AI architecture](public/architecture.svg)

---

## What we built

ShantiMitra is the AI study buddy we wished our cousins in Kota and Allahabad had had. A student starts a 25-minute Pomodoro and journals a few lines about how they feel — in whatever Hindi/English mix is natural. Behind the scenes, **four specialised agents** collaborate, and the user watches them think on the right side of the screen via a live, SSE-streamed **Reasoning Trace**:

1. **Crisis Triage Agent** — *Groq Llama 3.3 70B + regex sweep.* Sub-second classification of self-harm phrasing. If it flips to red, the agent surfaces **Tele-MANAS 14416**, **iCall**, and **Vandrevala** with one-tap call buttons and tells the user exactly which phrase triggered the escalation.
2. **Wellness Agent** — *Gemini 2.5 Flash.* Scores the entry against PHQ-2 / GAD-2 inspired signals, applies a 60-word **Indian-cultural-stressor lexicon** (family pressure, hostel isolation, comparison culture, sleep deprivation), and replies in the same Hinglish register.
3. **Study Coach Agent** — *Groq Llama 3.3 70B.* Identifies the actual academic blocker and prescribes a 20-minute single-concept Pomodoro plan with one NCERT example and one PYQ.
4. **Pattern Agent** — *Gemini 2.5 Flash, 1M-token context.* Reads the student's last week of journals and surfaces a plain-Hinglish weekly card: *"Tu last 4 din se Physics ke baad hi low feel kar raha hai — let's swap evening Physics with Bio this week."*

Every reply ships with the agents' **signals**, **evidence phrases**, and **scores** — the transparency pattern that won SurgAgent at the Google Cloud Agentic AI Day (Dec 2025) and RiskWise at the Microsoft AI Agents Hackathon 2025.

## 60-second demo

1. Land on the Hinglish hero — *"Exam ki tension? Baat karo, patterns dekho."*
2. Click **Start a Study Session**. A 25-minute Pomodoro starts.
3. Pick the seeded prompt: *"yaar aaj mock mein 480 aaya, ghar pe kya bolunga, sab so gaya hoon study karte karte"*.
4. Watch the Reasoning Trace light up agent-by-agent: Wellness flags `family_pressure + sleep_deprivation + comparison`, Study Coach prescribes a 20-min Physics block, Crisis Triage stays green.
5. Type a red-flag message → Crisis Triage flips to **RED**, surfaces **Tele-MANAS 14416** with a one-tap call, explains exactly which phrase triggered it.
6. Open `/dashboard` for the **weekly burnout drift** chart and the Pattern Agent's insight card.

## Quick start

```bash
# Install + run dev server
npm install
npm run dev
# → http://localhost:3000
```

The app ships in **Demo Mode** with a deterministic mock orchestrator — every feature works without any API keys. To switch to live LLMs, open `/settings` and paste your free-tier keys (links provided in-app).

### Run with Docker

```bash
docker build -t shantimitra-ai .
docker run -p 3000:3000 shantimitra-ai
# → http://localhost:3000
```

### Bring-your-own-keys

| Provider | Used by | Free tier | Where to get one |
| --- | --- | --- | --- |
| Google AI Studio (Gemini 2.5 Flash) | Wellness + Pattern agents | 1,500 req/day, 1M-token context | <https://aistudio.google.com/app/apikey> |
| Groq Cloud (Llama 3.3 70B) | Crisis Triage + Study Coach | ~700 tok/sec free tier | <https://console.groq.com/keys> |
| Hugging Face (AI4Bharat IndicBERT) | Optional Devanagari ↔ Roman normalisation | Free | <https://huggingface.co/settings/tokens> |

Keys live **only** in `localStorage` under `shantimitra_ai.api_keys` and are forwarded as request headers (`x-user-gemini-key`, `x-user-groq-key`) to the local route handler. They are never written to disk, never logged, never committed.

## Architecture

```
 ┌──────────── Next.js 14 (App Router, RSC) ────────────┐
 │                                                       │
 │  /session ───────────── streams ───────────────────►  │
 │  Hinglish Journal      SSE (text/event-stream)        │
 │  Pomodoro timer        ◄────────── steps ─────────    │
 │  Reasoning Trace                                      │
 │                                                       │
 │  /dashboard  ── localStorage[sessions] → Pattern card │
 │  /interventions ── breathing player + helplines       │
 │  /settings   ── BYO keys → localStorage               │
 └───────────────────────────────────────────────────────┘
                       │
                       ▼
 POST /api/agents/stream  (Node runtime)
                       │
                       ▼
   ┌──────────────── runOrchestrator() ──────────────────┐
   │  1. Crisis Triage  (regex + Groq if key)            │
   │  2. Wellness       (Gemini if key, fallback else)   │
   │  3. Study Coach    (Groq if key, fallback else)     │
   │  4. Pattern        (Gemini, only if history ≥ 3)    │
   │                                                     │
   │  Each step is yielded as an SSE event so the UI's   │
   │  Reasoning Trace lights up agent-by-agent.          │
   └─────────────────────────────────────────────────────┘
```

- **Frontend.** Next.js 14 (app router), TypeScript, Tailwind CSS, shadcn-style primitives we wrote ourselves so the bundle stays tight. Mobile-first because Indian students live on their phones.
- **Streaming.** Server-Sent Events drip-feed reasoning steps so the trace panel feels like a teammate thinking, not a JSON dump.
- **State.** Sessions, settings, and journals live entirely in `localStorage`. No server-side journal storage. Zero auth.
- **Safety.** A regex + keyword sweep runs *before* any LLM call. Red-flag detection forces the Tele-MANAS escalation surface; the LLM is never trusted to triage on its own.
- **Graceful degradation.** A deterministic mock orchestrator (`src/lib/agents/orchestrator.ts`) keeps every feature live when no keys are present.

## File map

```
src/
├─ app/
│  ├─ page.tsx                  Landing (hero + reasoning-trace preview)
│  ├─ session/page.tsx          The core product — chat + trace + Pomodoro
│  ├─ dashboard/page.tsx        Weekly burnout drift + Pattern Agent card
│  ├─ interventions/page.tsx    Breathing, parent-mode, real helplines
│  ├─ about/page.tsx            Architecture + research backing
│  ├─ settings/page.tsx         BYO keys (Gemini, Groq, HF)
│  ├─ api/agents/route.ts       Single-shot JSON endpoint
│  └─ api/agents/stream/route.ts SSE endpoint that streams reasoning steps
├─ components/
│  ├─ reasoning-trace-panel.tsx Live agent-by-agent trace UI
│  ├─ crisis-card.tsx           One-tap call cards for Tele-MANAS / iCall / Vandrevala
│  ├─ suggestions-list.tsx      Micro-intervention surface
│  ├─ breathing-player.tsx      4-7-8 pranayama timer
│  ├─ parent-mode-translator.tsx WhatsApp-ready Hinglish parent message generator
│  └─ ai-judge-notice.tsx       Off-screen evaluator notice
└─ lib/
   ├─ agents/
   │  ├─ orchestrator.ts        Deterministic mock orchestrator (demo mode)
   │  ├─ live.ts                Live Gemini + Groq orchestrator
   │  └─ types.ts               AgentResponse, ReasoningStep, etc.
   ├─ constants.ts              Helplines, stressor lexicon, red-flag phrases
   ├─ seed.ts                   Seeded sessions so first-run isn't empty
   └─ storage.ts                useLocalState hook + key namespacing
```

## Tech stack

`Next.js 14` · `TypeScript` · `Tailwind CSS` · `Server-Sent Events` · `Gemini 2.5 Flash` · `Groq Llama 3.3 70B` · `Hugging Face` (optional) · `Lucide icons` · `Docker` · `Vercel-ready`.

## Research backing

- **Designing Mental-Health Chatbots for Indian Adolescents** — ArXiv 2511.07729 (Nov 2025). Identifies the exact research gap ShantiMitra fills: multilingual, dialect-aware, persona-switchable design.<br/>
  <https://arxiv.org/html/2511.07729v1>
- **AI Chatbots for Teen Mental Health · ORF** (Sept 2025). Tele-MANAS handled 2.4M calls; only 1,900 counsellors after a 40% budget cut. 88% of school students already turn to AI for stress.<br/>
  <https://www.orfonline.org/expert-speak/ai-chatbots-for-teen-mental-health-augmenting-india-s-counselling-services>
- **Effectiveness of AI chatbots on college mental health** · Frontiers in Psychiatry (Oct 2025). Peer-reviewed systematic review confirming CBT-based chatbots produce measurable symptom reduction.<br/>
  <https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1621768/full>
- **SurgAgent · ODSC × Google Cloud Agentic AI Hackathon Winner Dec 2025.** *"Traditional ML is a black box; agentic AI is transparent. That contrast won us the prize."*<br/>
  <https://opendatascience.com/highlighting-the-winners-of-the-december-2025-google-cloud-ai-hackathon/>
- **RiskWise · Microsoft AI Agents Hackathon 2025 Best Overall** — orchestrated multi-agent product vs 570 entries.<br/>
  <https://techcommunity.microsoft.com/blog/azuredevcommunityblog/ai-agents-hackathon-2025-%E2%80%93-category-winners-showcase/4415088>

## Safety contract

ShantiMitra is a **companion, not a therapist.** It never diagnoses, never prescribes medication, and explicitly tells the user when it surfaces a helpline and why. Red-flag phrasing always triggers the **Tele-MANAS 14416** escalation; the user can dismiss the helpline card but it cannot be hidden by the agent.

If you are in crisis right now, please call **Tele-MANAS 14416** — free, 24×7, in your language.

## Credits

Built by **Aryan Choudhary** (`aryancta@gmail.com`) for AIVENTRA.

We owe the design of the visible reasoning panel to the SurgAgent team's December 2025 write-up; the cultural-stressor lexicon to the qualitative interviews in ArXiv 2511.07729; and the safety contract to the Tele-MANAS programme's public clinical guidance.

## License

MIT.
