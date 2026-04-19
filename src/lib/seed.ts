import type { JournalEntry, SessionRecord } from "./agents/types";
import { runMockOrchestrator } from "./agents/orchestrator";

const DAY = 86_400_000;

function entry(text: string, ts: number, history: string[] = []): JournalEntry {
  return {
    id: `e_${ts}`,
    text,
    ts,
    agentResponse: runMockOrchestrator(text, history),
  };
}

export function buildSeedSessions(): SessionRecord[] {
  const now = Date.now();
  const s1Texts = [
    "physics ka rotation aaj fir nahi chada, 2 ghante baith ke 3 question kiye",
    "shaam ko phir se low feel ho raha hai, mock ka result yaad aa gaya",
  ];
  const s2Texts = [
    "neend nahi aa rahi, 2 baj gaye, kal physics test hai",
    "mummy ne taunt mara cousin ke marks ka, mann nahi lag raha",
  ];
  const s3Texts = [
    "yaar aaj bahut akela feel ho raha hai hostel mein, ghar yaad aa raha",
    "insta dekh ke aur bura lag raha, sab AIR le rahe hain",
  ];

  const s4Texts = [
    "thoda better hoon aaj. Bio ka chapter complete kiya, breathing kiya raat ko",
  ];

  return [
    {
      id: "s_1",
      startedAt: now - 4 * DAY,
      endedAt: now - 4 * DAY + 25 * 60 * 1000,
      pomodoroMinutes: 25,
      subject: "Physics",
      mood: "low",
      entries: s1Texts.map((t, i) => entry(t, now - 4 * DAY + i * 60_000, s1Texts.slice(0, i))),
    },
    {
      id: "s_2",
      startedAt: now - 3 * DAY,
      endedAt: now - 3 * DAY + 50 * 60 * 1000,
      pomodoroMinutes: 50,
      subject: "Physics",
      mood: "anxious",
      entries: s2Texts.map((t, i) => entry(t, now - 3 * DAY + i * 60_000, [...s1Texts, ...s2Texts.slice(0, i)])),
    },
    {
      id: "s_3",
      startedAt: now - 2 * DAY,
      endedAt: now - 2 * DAY + 25 * 60 * 1000,
      pomodoroMinutes: 25,
      subject: "Physics",
      mood: "lonely",
      entries: s3Texts.map((t, i) => entry(t, now - 2 * DAY + i * 60_000, [...s1Texts, ...s2Texts, ...s3Texts.slice(0, i)])),
    },
    {
      id: "s_4",
      startedAt: now - 1 * DAY,
      endedAt: now - 1 * DAY + 25 * 60 * 1000,
      pomodoroMinutes: 25,
      subject: "Biology",
      mood: "ok",
      entries: s4Texts.map((t, i) => entry(t, now - 1 * DAY + i * 60_000, [...s1Texts, ...s2Texts, ...s3Texts])),
    },
  ];
}

export function flattenHistoryText(sessions: SessionRecord[]): string[] {
  return sessions.flatMap((s) => s.entries.map((e) => e.text));
}
