import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import type { UIMessage } from "ai";
import { MessageSquarePlus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { loadThreads, newThread, saveThreads, titleFrom, type QaThread } from "@/lib/qa-threads";
import { QaChat } from "./QaChat";

export function QaWorkspace({ threadId }: { threadId: string }) {
  const navigate = useNavigate();
  const [threads, setThreads] = useState<QaThread[] | null>(null);

  useEffect(() => {
    const stored = loadThreads();
    if (!stored.some((t) => t.id === threadId)) {
      const next = [{ ...newThread(), id: threadId }, ...stored];
      saveThreads(next);
      setThreads(next);
    } else setThreads(stored);
  }, [threadId]);

  const persist = useCallback(
    (messages: UIMessage[]) => {
      setThreads((prev) => {
        if (!prev) return prev;
        const next = prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages,
                title: titleFrom(messages),
                updatedAt: messages.length !== t.messages.length ? Date.now() : t.updatedAt,
              }
            : t,
        );
        saveThreads(next);
        return next;
      });
    },
    [threadId],
  );

  const create = () => {
    const thread = newThread();
    const next = [thread, ...(threads ?? [])];
    saveThreads(next);
    setThreads(next);
    void navigate({ to: "/ask/$threadId", params: { threadId: thread.id } });
  };

  const remove = (id: string) => {
    const next = (threads ?? []).filter((t) => t.id !== id);
    saveThreads(next);
    setThreads(next);
    if (id === threadId) {
      const fallback = next[0] ?? newThread();
      if (!next.length) saveThreads([fallback]);
      void navigate({ to: "/ask/$threadId", params: { threadId: fallback.id } });
    }
  };

  const active = threads?.find((t) => t.id === threadId);
  const sorted = [...(threads ?? [])].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <div className="mx-auto flex h-[calc(100dvh-4.5rem)] max-w-7xl">
      <aside className="hidden w-72 shrink-0 flex-col border-r border-border bg-secondary/40 md:flex">
        <div className="p-4">
          <Button variant="navy" className="w-full" onClick={create}>
            <MessageSquarePlus className="h-4 w-4" />
            New question
          </Button>
        </div>
        <nav aria-label="Saved questions" className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {sorted.map((t) => (
            <div
              key={t.id}
              className={cn(
                "group flex items-center rounded-md",
                t.id === threadId ? "bg-card shadow-sm" : "hover:bg-card/70",
              )}
            >
              <Link
                to="/ask/$threadId"
                params={{ threadId: t.id }}
                className="min-w-0 flex-1 truncate px-3 py-2.5 text-sm text-foreground"
              >
                {t.title}
              </Link>
              <button
                type="button"
                onClick={() => remove(t.id)}
                aria-label={`Delete "${t.title}"`}
                className="mr-1 rounded p-1.5 text-muted-foreground opacity-60 hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </nav>
        <p className="border-t border-border p-4 text-xs text-muted-foreground">
          Questions are saved only in this browser.
        </p>
      </aside>
      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="eyebrow">Q&amp;A helper</p>
            <h1 className="truncate font-display text-xl font-semibold text-navy">
              {active?.title ?? "TPE 331 questions"}
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="outline" size="sm" className="min-h-11 advisory-focus">
              <Link to="/">Back to site</Link>
            </Button>
            {sorted.length > 1 && (
              <select
                aria-label="Saved questions"
                className="max-w-36 rounded-md border border-input bg-background px-2 py-1.5 text-sm md:hidden"
                value={threadId}
                onChange={(e) =>
                  void navigate({ to: "/ask/$threadId", params: { threadId: e.target.value } })
                }
              >
                {sorted.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            )}
            <Button
              size="sm"
              variant="outline"
              className="md:hidden"
              onClick={create}
              aria-label="New question"
            >
              <MessageSquarePlus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {active && (
          <QaChat
            key={threadId}
            threadId={threadId}
            initialMessages={active.messages}
            onMessages={persist}
          />
        )}
      </section>
    </div>
  );
}
