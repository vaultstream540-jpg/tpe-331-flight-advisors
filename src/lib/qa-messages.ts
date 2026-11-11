import { z } from "zod";

const part = z.object({ type: z.string(), text: z.string().optional() }).passthrough();
const message = z
  .object({
    id: z.string().max(100),
    role: z.enum(["user", "assistant", "system"]),
    parts: z.array(part).max(20),
  })
  .passthrough();
export const qaRequestSchema = z
  .object({ messages: z.array(message).min(1).max(40) })
  .passthrough();

export const MAX_QUESTION_CHARS = 1500;
const MAX_TURNS = 12;

/** Converts browser UI messages into bounded model input; only user/assistant text is forwarded. */
export function toModelInput(messages: z.infer<typeof message>[]) {
  const turns = messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.parts
        .filter((p) => p.type === "text" && p.text)
        .map((p) => p.text)
        .join("\n")
        .slice(0, m.role === "user" ? MAX_QUESTION_CHARS : 4000)
        .trim(),
    }))
    .filter((m) => m.content);
  return turns.slice(-MAX_TURNS);
}
