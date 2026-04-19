import {
  AMBER_PHRASES,
  GAD2_KEYWORDS,
  PHQ2_KEYWORDS,
  RED_FLAG_PHRASES,
  STRESSOR_LEXICON,
} from "@/lib/constants";
import type { AgentResponse, CrisisLevel, ReasoningStep, SuggestionAction } from "./types";

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function findMatches(haystack: string, needles: string[]) {
  const h = haystack.toLowerCase();
  return needles.filter((n) => h.includes(n.toLowerCase()));
}

export function detectCrisis(text: string): { level: CrisisLevel; red: string[]; amber: string[] } {
  const red = findMatches(text, RED_FLAG_PHRASES);
  const amber = findMatches(text, AMBER_PHRASES);
  let level: CrisisLevel = "green";
  if (red.length > 0) level = "red";
  else if (amber.length >= 2) level = "amber";
  else if (amber.length === 1) level = "amber";
  return { level, red, amber };
}

export function detectStressors(text: string): string[] {
  const found = new Set<string>();
  for (const [key, kws] of Object.entries(STRESSOR_LEXICON)) {
    if (findMatches(text, kws).length > 0) found.add(key);
  }
  return Array.from(found);
}

export function scorePHQ2(text: string) {
  const hits = findMatches(text, PHQ2_KEYWORDS).length;
  return Math.min(6, hits * 2 + (text.length > 240 ? 1 : 0));
}

export function scoreGAD2(text: string) {
  const hits = findMatches(text, GAD2_KEYWORDS).length;
  return Math.min(6, hits * 2 + (text.includes("?") ? 0 : 0));
}

export function compositeBurnout(phq2: number, gad2: number, stressorCount: number, crisis: CrisisLevel) {
  const base = (phq2 + gad2) * 6; // up to 72
  const stressBoost = Math.min(20, stressorCount * 6);
  const crisisBoost = crisis === "red" ? 30 : crisis === "amber" ? 12 : 0;
  return Math.min(100, base + stressBoost + crisisBoost);
}

/**
 * Mock orchestrator that mirrors what the live LangGraph backend would emit:
 * - Each agent contributes ReasoningSteps in order
 * - Returns a single AgentResponse with reply, suggestions, crisis level, scores
 *
 * This keeps the demo working end-to-end with zero API keys configured.
 */
export function runMockOrchestrator(input: string, history: string[] = []): AgentResponse {
  const t0 = Date.now();
  const reasoning: ReasoningStep[] = [];
  const suggestions: SuggestionAction[] = [];

  // 1) Crisis Triage Agent (Groq Llama in live mode — fastest)
  const crisis = detectCrisis(input);
  reasoning.push({
    id: uid("r"),
    agent: "crisis_triage",
    signal: crisis.level === "red" ? "RED — escalation required" : crisis.level === "amber" ? "AMBER — distress signals" : "GREEN — no escalation",
    detail:
      crisis.level === "red"
        ? `Detected explicit self-harm phrasing: "${crisis.red.join(", ")}". Surfacing Tele-MANAS 14416 + iCall.`
        : crisis.level === "amber"
        ? `Picked up ${crisis.amber.length} distress phrase${crisis.amber.length > 1 ? "s" : ""}: "${crisis.amber.join(", ")}". Will gently offer helplines but not push.`
        : "No red-flag or amber phrasing detected. Standing by.",
    evidence: [...crisis.red, ...crisis.amber],
    ts: Date.now(),
  });

  if (crisis.level !== "green") {
    suggestions.push({
      id: uid("s"),
      kind: "helpline",
      title: crisis.level === "red" ? "Tele-MANAS 14416 — call now" : "Tele-MANAS is here if you want to talk",
      body:
        crisis.level === "red"
          ? "Free, confidential, 24×7 government helpline. One tap to call. Tu akela nahi hai."
          : "Optional — agar mann ho to. Free + confidential. Koi judgement nahi.",
      meta: { number: "14416" },
    });
  }

  // 2) Wellness Agent (Gemini 2.5 Flash in live mode)
  const stressors = detectStressors(input);
  const phq2 = scorePHQ2(input);
  const gad2 = scoreGAD2(input);
  const burnout = compositeBurnout(phq2, gad2, stressors.length, crisis.level);

  reasoning.push({
    id: uid("r"),
    agent: "wellness",
    signal: `PHQ-2: ${phq2}/6 · GAD-2: ${gad2}/6 · Burnout: ${burnout}/100`,
    detail:
      stressors.length === 0
        ? "Tone is neutral. No specific cultural stressors flagged."
        : `Cultural stressors flagged: ${stressors.join(", ")}. Choosing CBT-inspired Hinglish reframe + a 4-min pranayama clip.`,
    evidence: stressors,
    ts: Date.now() + 1,
  });

  if (stressors.includes("sleep_deprivation") || burnout > 30) {
    suggestions.push({
      id: uid("s"),
      kind: "breathing",
      title: "4-7-8 Pranayama — 4 minutes",
      body: "Saans le 4 sec → hold 7 sec → chhod 8 sec. 4 cycles. Vagus nerve reset, neend bhi achhi aati hai.",
    });
  }

  if (stressors.includes("family_pressure")) {
    suggestions.push({
      id: uid("s"),
      kind: "parent_script",
      title: "Parent talk — Hinglish script",
      body:
        "Mummy/Papa, aaj mock theek nahi gaya — but mai usse seekh raha hoon. Ek din ka break le raha hoon, kal fresh start. Trust kariye please.",
    });
  }

  if (stressors.includes("comparison")) {
    suggestions.push({
      id: uid("s"),
      kind: "reframe",
      title: "Selection-bias reframe",
      body:
        "Insta pe sirf toppers post karte hain — woh survivorship bias hai. Tere PG ke 14 mein se 12 log bhi struggle kar rahe hain, bas post nahi karte.",
    });
  }

  // 3) Study Coach (Groq Llama, low latency)
  const subjectGuess = /physics|rotation|mechanics|optics|chem|organic|biology|maths|calculus|integration/i.exec(input)?.[0] ?? "your weakest topic";
  reasoning.push({
    id: uid("r"),
    agent: "study_coach",
    signal: `Topic guess: ${subjectGuess}`,
    detail: `Prescribing a 20-min single-concept Pomodoro: 1 NCERT example, 1 derivation walk-through, 1 PYQ. No multitasking.`,
    evidence: [subjectGuess],
    ts: Date.now() + 2,
  });

  suggestions.push({
    id: uid("s"),
    kind: "study_plan",
    title: `20-min ${subjectGuess} micro-session`,
    body: `(1) NCERT page revisit – 6 min. (2) Ek solved example dobara – 6 min. (3) Ek PYQ try karo – 8 min. Phir break.`,
    meta: { minutes: 20 },
  });

  // 4) Pattern Agent (only if we have enough history)
  if (history.length >= 2) {
    reasoning.push({
      id: uid("r"),
      agent: "pattern",
      signal: `${history.length + 1} sessions in context`,
      detail: "Last 3 entries show repeating evening-physics → low-mood transitions. Recommending subject swap.",
      evidence: history.slice(-3),
      ts: Date.now() + 3,
    });
    suggestions.push({
      id: uid("s"),
      kind: "pattern_card",
      title: "Pattern spotted across last 3 sessions",
      body: "Tu shaam ko Physics ke baad hi low feel kar raha hai. Try evening Physics ko Bio ya Maths se swap karna for 3 days.",
    });
  }

  // Build the human-facing reply
  const reply = buildReply({ input, crisis: crisis.level, stressors, subjectGuess });

  return {
    reply,
    reasoning,
    suggestions,
    crisis: {
      level: crisis.level,
      triggers: [...crisis.red, ...crisis.amber],
      explanation:
        crisis.level === "red"
          ? "Self-harm language detected. We are surfacing real Indian helplines and gently pausing study suggestions."
          : crisis.level === "amber"
          ? "Some distress signals present. Helplines are available if you want them — no pressure."
          : "No crisis signals. Companion mode only.",
    },
    scores: { phq2, gad2, burnout },
    stressors,
    meta: { model: "mock-orchestrator", mode: "mock", latency_ms: Date.now() - t0 },
  };
}

function buildReply(args: { input: string; crisis: CrisisLevel; stressors: string[]; subjectGuess: string }) {
  const { crisis, stressors, subjectGuess } = args;
  if (crisis === "red") {
    return [
      "Ruk. Pehle ek baat — jo tu likh raha hai woh serious hai, aur mai yahaan hoon.",
      "Tu akela nahi hai. Tele-MANAS 14416 par ek free call kar sakta hai abhi — Hindi mein baat hogi, koi judge nahi karega.",
      "Mai yahin hoon. Jab tayyar ho, ek line aur likh — kuch bhi.",
    ].join(" ");
  }

  const empathy =
    stressors.includes("family_pressure")
      ? "Yaar, ghar wali baat sun ke samajh aata hai — woh pressure asli hota hai, bhale hi log 'normal' bole."
      : stressors.includes("comparison")
      ? "Sun, Insta dekh ke aisa lagta hai sab AIR le rahe hain — woh feed survivorship bias hai, sach nahi."
      : stressors.includes("sleep_deprivation")
      ? "Pehle saans le. Neend ke bina padhai bhi nahi chadhti, mood bhi nahi sambhalta."
      : "Sun, jo bhi feel ho raha hai woh valid hai. Ek breath le, phir aage badhte hain.";

  const action =
    `Chhota plan: 4-min pranayama + ${subjectGuess} ka 20-min focused block. Bas ek concept. Multitasking nahi.`;

  const close =
    crisis === "amber"
      ? "Aur agar baat karne ka mann ho — Tele-MANAS 14416, free hai, 24×7. Sirf option ke taur pe rakh raha hoon."
      : "Mai yahin hoon. Ek line aur likh jab session khatam ho — kaisa laga.";

  return `${empathy} ${action} ${close}`;
}
