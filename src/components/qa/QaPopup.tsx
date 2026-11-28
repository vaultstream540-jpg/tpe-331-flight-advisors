import { useCallback, useState } from "react";
import type { UIMessage } from "ai";
import { MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ensureThread, loadThreads, newThread, saveThreads, titleFrom } from "@/lib/qa-threads";
import { QaChat } from "./QaChat";

export function QaPopup() {
  const [thread, setThread] = useState(ensureThread);
  const persist = useCallback((messages: UIMessage[]) => {
    const stored = loadThreads();
    const next = { ...thread, messages, title: titleFrom(messages), updatedAt: Date.now() };
    saveThreads([next, ...stored.filter((item) => item.id !== thread.id)]);
  }, [thread]);

  const create = () => {
    const next = newThread();
    saveThreads([next, ...loadThreads()]);
    setThread(next);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
        <p className="text-xs text-muted-foreground">Saved only in this browser</p>
        <Button variant="ghost" size="icon" className="h-11 w-11 advisory-focus" onClick={create} aria-label="New question" title="New question">
          <MessageSquarePlus />
        </Button>
      </div>
      <QaChat key={thread.id} threadId={thread.id} initialMessages={thread.messages} onMessages={persist} compact />
    </div>
  );
}