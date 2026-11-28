import { beforeEach, describe, expect, it } from "vitest";
import { ensureThread, loadThreads, newThread, saveThreads } from "@/lib/qa-threads";

describe("Q&A conversation persistence", () => {
  beforeEach(() => window.localStorage.clear());

  it("reopens the saved conversation without creating another thread", () => {
    const thread = newThread();
    thread.messages = [{ id: "question-1", role: "user", parts: [{ type: "text", text: "Do you offer on-site consulting?" }] }];
    saveThreads([thread]);
    const restored = ensureThread();
    expect(restored.id).toBe(thread.id);
    expect(restored.messages).toEqual(thread.messages);
    expect(loadThreads()).toHaveLength(1);
  });
});