import { runOrchestrator } from "@/lib/agents/live";
import type { AgentResponse } from "@/lib/agents/types";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { input: string; history?: string[] };
    const input = (body?.input ?? "").toString().trim();
    if (!input) {
      return NextResponse.json({ error: "input required" }, { status: 400 });
    }
    const geminiKey = req.headers.get("x-user-gemini-key") ?? undefined;
    const groqKey = req.headers.get("x-user-groq-key") ?? undefined;

    const result: AgentResponse = await runOrchestrator(input, {
      geminiKey: geminiKey || undefined,
      groqKey: groqKey || undefined,
      history: Array.isArray(body.history) ? body.history.slice(-12) : [],
    });

    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: "orchestrator_failed", message: (e as Error).message }, { status: 500 });
  }
}
