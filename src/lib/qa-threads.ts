import type { UIMessage } from "ai";

export type QaThread = { id: string; title: string; updatedAt: number; messages: UIMessage[] };
const KEY = "tpe331-qa-threads";

export function loadThreads(): QaThread[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((t) => t && typeof t.id === "string" && Array.isArray(t.messages))
      : [];
  } catch {
    return [];
  }
}

export function saveThreads(threads: QaThread[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(threads.slice(0, 30)));
  } catch {
    /* storage full or blocked */
  }
}

export const newThread = (): QaThread => ({
  id: crypto.randomUUID().slice(0, 8),
  title: "New question",
  updatedAt: Date.now(),
  messages: [],
});

/** Returns the most recent thread, creating and storing one only when none exist (idempotent). */
export function ensureThread(): QaThread {
  const threads = loadThreads();
  const latest = [...threads].sort((a, b) => b.updatedAt - a.updatedAt)[0];
  if (latest) return latest;
  const thread = newThread();
  saveThreads([thread]);
  return thread;
}

export function titleFrom(messages: UIMessage[]) {
  const first = messages.find((m) => m.role === "user");
  const text =
    first?.parts
      .map((p) => (p.type === "text" ? p.text : ""))
      .join(" ")
      .trim() ?? "";
  return text ? (text.length > 48 ? `${text.slice(0, 47)}…` : text) : "New question";
}
