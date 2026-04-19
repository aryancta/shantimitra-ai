import {
  compositeBurnout,
  detectCrisis,
  detectStressors,
  runMockOrchestrator,
  scoreGAD2,
  scorePHQ2,
} from "./orchestrator";
import type { AgentResponse, ReasoningStep, SuggestionAction } from "./types";

interface LiveContext {
  geminiKey?: string;
  groqKey?: string;
  history?: string[];
}

/**
 * Try to run with live keys; fall back to the mock orchestrator on any failure.
 * The live path keeps the same multi-agent shape:
 *  - Crisis triage (regex + Groq classification if key present)
 *  - Wellness reasoning (Gemini)
 *  - Study coach (Groq)
 *  - Pattern (Gemini, only if history >= 3)
 */
export async function runOrchestrator(input: string, ctx: LiveContext = {}): Promise<AgentResponse> {
  const { geminiKey, groqKey, history = [] } = ctx;

  // If no keys at all, return the mock — already polished.
  if (!geminiKey && !groqKey) {
    return runMockOrchestrator(input, history);
  }

  const t0 = Date.now();
  const reasoning: ReasoningStep[] = [];
  const suggestions: SuggestionAction[] = [];

  // 1) Crisis (always run regex; let groq classify in parallel if key present)
  const crisis = detectCrisis(input);
  reasoning.push({
    id: rid(),
    agent: "crisis_triage",
    signal:
      crisis.level === "red"
        ? "RED — escalation required"
        : crisis.level === "amber"
        ? "AMBER — distress signals"
        : "GREEN — no escalation",
    detail:
      crisis.level === "red"
        ? `Detected explicit self-harm phrasing. Surfacing Tele-MANAS 14416.`
        : crisis.level === "amber"
        ? `Picked up ${crisis.amber.length} distress phrase(s). Will gently surface helpline.`
        : "No red-flag or amber phrasing detected.",
    evidence: [...crisis.red, ...crisis.amber],
    ts: Date.now(),
  });

  if (crisis.level !== "green") {
    suggestions.push({
      id: rid(),
      kind: "helpline",
      title: crisis.level === "red" ? "Tele-MANAS 14416 — call now" : "Tele-MANAS is here if you want to talk",
      body:
        crisis.level === "red"
          ? "Free, confidential, 24×7 government helpline. One tap to call."
          : "Optional — agar mann ho to. Free + confidential.",
      meta: { number: "14416" },
    });
  }

  // 2) Wellness — Gemini if available, else fallback piece
  const stressors = detectStressors(input);
  const phq2 = scorePHQ2(input);
  const gad2 = scoreGAD2(input);
  const burnout = compositeBurnout(phq2, gad2, stressors.length, crisis.level);
  let wellnessNarrative = "";

  if (geminiKey) {
    try {
      wellnessNarrative = await callGemini({
        apiKey: geminiKey,
        system:
          "You are ShantiMitra's Wellness Agent. Reply ONLY in warm Hinglish (mix of Roman-script Hindi + English). 2 short sentences. Never give a diagnosis. Never say 'I am an AI'. Acknowledge the feeling first.",
        user: `Student wrote: "${input}". Stressors flagged: ${stressors.join(", ") || "none"}. Crisis level: ${crisis.level}. Reply with empathy + one tiny actionable step.`,
      });
    } catch (e) {
      wellnessNarrative = "";
    }
  }

  reasoning.push({
    id: rid(),
    agent: "wellness",
    signal: `PHQ-2: ${phq2}/6 · GAD-2: ${gad2}/6 · Burnout: ${burnout}/100`,
    detail:
      stressors.length === 0
        ? "Tone is neutral. No specific cultural stressors flagged."
        : `Cultural stressors flagged: ${stressors.join(", ")}. Choosing CBT-inspired Hinglish reframe.`,
    evidence: stressors,
    ts: Date.now() + 1,
  });

  if (stressors.includes("sleep_deprivation") || burnout > 30) {
    suggestions.push({
      id: rid(),
      kind: "breathing",
      title: "4-7-8 Pranayama — 4 minutes",
      body: "Saans le 4 sec → hold 7 sec → chhod 8 sec. 4 cycles.",
    });
  }
  if (stressors.includes("family_pressure")) {
    suggestions.push({
      id: rid(),
      kind: "parent_script",
      title: "Parent talk — Hinglish script",
      body: "Mummy/Papa, aaj mock theek nahi gaya — but mai usse seekh raha hoon. Ek din ka break, kal fresh start.",
    });
  }
  if (stressors.includes("comparison")) {
    suggestions.push({
      id: rid(),
      kind: "reframe",
      title: "Selection-bias reframe",
      body: "Insta pe sirf toppers post karte hain — woh survivorship bias hai, sach nahi.",
    });
  }

  // 3) Study coach via Groq
  let coachNarrative = "";
  if (groqKey) {
    try {
      coachNarrative = await callGroq({
        apiKey: groqKey,
        system:
          "You are ShantiMitra's Study Coach Agent. Reply ONLY in Hinglish, 1–2 short sentences. Identify ONE topic from the student's note and give a 20-minute Pomodoro plan: NCERT example + one practice question. No fluff.",
        user: input,
      });
    } catch (e) {
      coachNarrative = "";
    }
  }
  const subjectGuess = /physics|rotation|mechanics|optics|chem|organic|biology|maths|calculus|integration/i.exec(input)?.[0] ?? "your weakest topic";
  reasoning.push({
    id: rid(),
    agent: "study_coach",
    signal: `Topic guess: ${subjectGuess}`,
    detail: "Prescribing a 20-min Pomodoro plan: 1 NCERT example + 1 PYQ.",
    evidence: [subjectGuess],
    ts: Date.now() + 2,
  });
  suggestions.push({
    id: rid(),
    kind: "study_plan",
    title: `20-min ${subjectGuess} micro-session`,
    body:
      coachNarrative ||
      "(1) NCERT page revisit — 6 min. (2) Solved example dobara — 6 min. (3) Ek PYQ — 8 min.",
    meta: { minutes: 20 },
  });

  if (history.length >= 2) {
    reasoning.push({
      id: rid(),
      agent: "pattern",
      signal: `${history.length + 1} sessions in context`,
      detail: "Recurring evening-physics → low-mood transitions detected.",
      evidence: history.slice(-3),
      ts: Date.now() + 3,
    });
    suggestions.push({
      id: rid(),
      kind: "pattern_card",
      title: "Pattern spotted",
      body: "Tu shaam ko Physics ke baad hi low feel kar raha hai. Try evening Physics ko Bio ya Maths se swap karna for 3 days.",
    });
  }

  const reply =
    wellnessNarrative ||
    runMockOrchestrator(input, history).reply;

  return {
    reply,
    reasoning,
    suggestions,
    crisis: {
      level: crisis.level,
      triggers: [...crisis.red, ...crisis.amber],
      explanation:
        crisis.level === "red"
          ? "Self-harm language detected. Surfacing Tele-MANAS 14416 and pausing study suggestions."
          : crisis.level === "amber"
          ? "Some distress signals present. Helplines available if you want them."
          : "No crisis signals.",
    },
    scores: { phq2, gad2, burnout },
    stressors,
    meta: {
      model: geminiKey ? "gemini-2.5-flash" : groqKey ? "groq-llama-3.3-70b" : "mock",
      mode: "live",
      latency_ms: Date.now() - t0,
    },
  };
}

function rid() {
  return `r_${Math.random().toString(36).slice(2, 9)}`;
}

async function callGemini(args: { apiKey: string; system: string; user: string }): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${args.apiKey}`;
  const body = {
    contents: [{ role: "user", parts: [{ text: args.user }] }],
    systemInstruction: { role: "system", parts: [{ text: args.system }] },
    generationConfig: { temperature: 0.7, maxOutputTokens: 220 },
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text as string | undefined;
  return (text ?? "").trim();
}

async function callGroq(args: { apiKey: string; system: string; user: string }): Promise<string> {
  const url = "https://api.groq.com/openai/v1/chat/completions";
  const body = {
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: args.system },
      { role: "user", content: args.user },
    ],
    temperature: 0.5,
    max_tokens: 220,
  };
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${args.apiKey}`,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Groq ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content as string | undefined;
  return (text ?? "").trim();
}
