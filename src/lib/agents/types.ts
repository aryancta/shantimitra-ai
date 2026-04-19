export type AgentName = "wellness" | "study_coach" | "crisis_triage" | "pattern";

export type CrisisLevel = "green" | "amber" | "red";

export interface ReasoningStep {
  id: string;
  agent: AgentName;
  signal: string;
  detail: string;
  evidence?: string[];
  ts: number;
}

export interface SuggestionAction {
  id: string;
  kind: "breathing" | "study_plan" | "parent_script" | "reframe" | "helpline" | "pattern_card";
  title: string;
  body: string;
  meta?: Record<string, string | number>;
}

export interface AgentResponse {
  reply: string;
  reasoning: ReasoningStep[];
  suggestions: SuggestionAction[];
  crisis: {
    level: CrisisLevel;
    triggers: string[];
    explanation: string;
  };
  scores: {
    phq2: number; // 0-6 inspired
    gad2: number; // 0-6 inspired
    burnout: number; // 0-100 composite
  };
  stressors: string[];
  meta: {
    model: string;
    mode: "live" | "mock";
    latency_ms: number;
  };
}

export interface JournalEntry {
  id: string;
  text: string;
  ts: number;
  agentResponse?: AgentResponse;
}

export interface SessionRecord {
  id: string;
  startedAt: number;
  endedAt?: number;
  pomodoroMinutes: number;
  entries: JournalEntry[];
  subject?: string;
  mood?: string;
}
