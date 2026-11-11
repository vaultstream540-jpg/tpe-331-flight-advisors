import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { buildKnowledge, qaInstructions } from "@/lib/qa-knowledge";
import { qaRequestSchema, toModelInput } from "@/lib/qa-messages";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

async function loadKnowledge() {
  const sb = publicClient();
  const [settings, cats, svcs] = await Promise.all([
    sb.from("site_settings").select("key, value").in("key", ["business", "about"]),
    sb.from("service_categories").select("id, title, description, sort_order").order("sort_order"),
    sb.from("services").select("category_id, name, description, sort_order").order("sort_order"),
  ]);
  if (settings.error || cats.error || svcs.error) throw new Error("Site content unavailable");
  const map: { business?: Record<string, string>; about?: { body?: string } } = {};
  for (const r of settings.data) (map as Record<string, unknown>)[r.key] = r.value;
  const categories = cats.data.map((c) => ({
    ...c,
    services: svcs.data.filter((s) => s.category_id === c.id),
  }));
  return buildKnowledge(map.business ?? {}, categories, map.about?.body);
}

function friendly(error: unknown) {
  if (error instanceof GatewayError) {
    console.error("Q&A helper AI error", {
      code: error.code,
      httpStatus: error.httpStatus,
      outcome: error.outcome,
      ids: error.ids,
    });
    if (error.httpStatus === 429)
      return "The helper is busy right now. Please try again in a minute, or send an enquiry.";
  } else console.error("Q&A helper error", error);
  return "The helper can't answer right now. Please send an enquiry or call us directly.";
}

export const Route = createFileRoute("/api/public/ask")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin && new URL(origin).host !== new URL(request.url).host)
          return new Response("Forbidden", { status: 403 });
        let body: z.infer<typeof qaRequestSchema>;
        try {
          body = qaRequestSchema.parse(await request.json());
        } catch {
          return Response.json({ error: "Please ask a shorter question." }, { status: 400 });
        }
        const input = toModelInput(body.messages);
        if (!input.length || input[input.length - 1]!.role !== "user")
          return Response.json({ error: "Missing question." }, { status: 400 });

        const stream = createUIMessageStream({
          execute: async ({ writer }) => {
            const knowledge = await loadKnowledge();
            const events = await streamResponse(
              {
                model: "openai/gpt-6-astra",
                instructions: qaInstructions(knowledge),
                input,
                reasoning: { effort: "low" },
              },
              { signal: request.signal },
            );
            const id = "answer";
            let started = false;
            for await (const event of events) {
              if (
                event.type === "response.output_text.delta" ||
                event.type === "response.refusal.delta"
              ) {
                if (!started) {
                  writer.write({ type: "text-start", id });
                  started = true;
                }
                writer.write({ type: "text-delta", id, delta: event.delta });
              }
            }
            if (started) writer.write({ type: "text-end", id });
            else throw new Error("Empty answer");
          },
          onError: friendly,
        });
        return createUIMessageStreamResponse({ stream, headers: { "Cache-Control": "no-store" } });
      },
    },
  },
});
