import { runOrchestrator } from "@/lib/agents/live";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

/**
 * Server-Sent Events endpoint that streams reasoning steps one at a time
 * so the UI's Reasoning Trace panel can light up live, agent by agent.
 *
 * Event format (newline-delimited JSON, one per line):
 *   { "type": "step", "step": ReasoningStep }
 *   { "type": "suggestion", "suggestion": SuggestionAction }
 *   { "type": "reply", "reply": string, "scores": {...}, "crisis": {...}, "stressors": [...], "meta": {...} }
 *   { "type": "done" }
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const input = (body?.input ?? "").toString().trim();
  if (!input) {
    return new Response(JSON.stringify({ error: "input required" }), { status: 400 });
  }
  const geminiKey = req.headers.get("x-user-gemini-key") || undefined;
  const groqKey = req.headers.get("x-user-groq-key") || undefined;
  const history: string[] = Array.isArray(body.history) ? body.history.slice(-12) : [];

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      };
      try {
        // Run orchestrator then drip-feed steps for the visible reasoning effect.
        const result = await runOrchestrator(input, { geminiKey, groqKey, history });
        for (const step of result.reasoning) {
          send({ type: "step", step });
          await sleep(280);
        }
        for (const suggestion of result.suggestions) {
          send({ type: "suggestion", suggestion });
          await sleep(160);
        }
        send({
          type: "reply",
          reply: result.reply,
          scores: result.scores,
          crisis: result.crisis,
          stressors: result.stressors,
          meta: result.meta,
        });
        send({ type: "done" });
      } catch (e) {
        send({ type: "error", message: (e as Error).message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
