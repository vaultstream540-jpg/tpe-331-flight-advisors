import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { CalendarClock, Mail, RotateCcw } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion";
import { Button } from "@/components/ui/button";
import { MAX_QUESTION_CHARS } from "@/lib/qa-messages";
import emblem from "@/assets/qa-emblem.png";
import { cn } from "@/lib/utils";

const STARTERS = [
  "What TPE 331 services do you offer?",
  "Can you help with a pre-purchase evaluation?",
  "Do you travel to my aircraft?",
  "Do you work with customers in Europe?",
];

function EnquiryLinks() {
  return (
    <div className="flex flex-wrap gap-2 pt-1">
      <Button asChild size="sm" variant="gold">
        <Link to="/contact">
          <Mail className="h-3.5 w-3.5" />
          Send an enquiry
        </Link>
      </Button>
      <Button asChild size="sm" variant="outline">
        <Link to="/book">
          <CalendarClock className="h-3.5 w-3.5" />
          Book a video consultation
        </Link>
      </Button>
    </div>
  );
}

export function QaChat({
  threadId,
  initialMessages,
  onMessages,
  compact = false,
}: {
  threadId: string;
  initialMessages: UIMessage[];
  onMessages: (messages: UIMessage[]) => void;
  compact?: boolean;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { messages, sendMessage, status, stop, error, regenerate } = useChat({
    id: threadId,
    messages: initialMessages,
    transport: new DefaultChatTransport({ api: "/api/public/ask" }),
  });

  useEffect(() => {
    onMessages(messages);
  }, [messages, status, onMessages]);

  useEffect(() => {
    if (!compact && (status === "ready" || status === "error")) textareaRef.current?.focus();
  }, [status, threadId, compact]);

  const busy = status === "submitted" || status === "streaming";
  const ask = (text: string) => {
    const question = text.trim().slice(0, MAX_QUESTION_CHARS);
    if (question && !busy) void sendMessage({ text: question });
  };
  const handleSubmit = (message: PromptInputMessage) => ask(message.text ?? "");
  const last = messages[messages.length - 1];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Conversation className="min-h-0" initial={compact ? (initialMessages.length ? "instant" : false) : "smooth"} resize={compact ? "instant" : "smooth"}>
        <ConversationContent className={cn("mx-auto w-full max-w-3xl gap-6 px-4 py-6 sm:px-6", compact && "gap-4 px-4 py-4 sm:px-4")}>
          {messages.length === 0 ? (
            <ConversationEmptyState className={cn("py-10", compact && "px-0 py-2")}>
              <img src={emblem} alt="" width={72} height={72} className={cn("h-18 w-18", compact && "h-12 w-12")} />
              <div className="max-w-md space-y-2">
                <h2 className={cn("font-display text-3xl font-semibold text-navy", compact && "text-2xl")}>
                  Ask about our TPE 331 services
                </h2>
                <p className="text-sm text-muted-foreground">
                  AI answers use this website’s service information and can make mistakes. For advice on
                  your aircraft or engine, send an enquiry.
                </p>
              </div>
              <div className="mt-2 flex max-w-xl flex-wrap justify-center gap-2">
                {STARTERS.map((s) => (
                  <Suggestion
                    key={s}
                    suggestion={s}
                    onClick={ask}
                    className="h-auto min-h-11 whitespace-normal py-2 text-left"
                  />
                ))}
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((m) => (
              <Message key={m.id} from={m.role}>
                {m.role === "assistant" && (
                  <img src={emblem} alt="" width={28} height={28} className="h-7 w-7" />
                )}
                <MessageContent className="group-[.is-user]:bg-navy group-[.is-user]:text-navy-foreground text-[0.95rem] leading-relaxed">
                  {m.parts.map((p, i) =>
                    p.type === "text" ? (
                      m.role === "assistant" ? (
                        <MessageResponse key={i}>{p.text}</MessageResponse>
                      ) : (
                        <p key={i} className="whitespace-pre-wrap">
                          {p.text}
                        </p>
                      )
                    ) : null,
                  )}
                </MessageContent>
                {m.role === "assistant" && (m !== last || status === "ready") && <EnquiryLinks />}
              </Message>
            ))
          )}
          {status === "submitted" && (
            <Message from="assistant">
              <img src={emblem} alt="" width={28} height={28} className="h-7 w-7" />
              <Shimmer className="text-sm">Checking our service information…</Shimmer>
            </Message>
          )}
          {error && (
            <div
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm"
            >
              <p className="text-foreground">
                {error.message && !error.message.startsWith("{")
                  ? error.message
                  : "The helper can't answer right now. Please send an enquiry or call us directly."}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => void regenerate()}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Try again
                </Button>
                <EnquiryLinks />
              </div>
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className={cn("shrink-0 border-t border-border bg-background/95 px-4 pb-4 pt-3 sm:px-6", compact && "qa-composer sm:px-4")}>
        <div className="mx-auto w-full max-w-3xl">
          {messages.length > 0 && !busy && !compact && (
            <Suggestions className="mb-2">
              {STARTERS.slice(0, 3).map((s) => (
                <Suggestion key={s} suggestion={s} onClick={ask} />
              ))}
            </Suggestions>
          )}
          <PromptInput onSubmit={handleSubmit} className="rounded-lg bg-card shadow-elegant">
            <PromptInputTextarea
              ref={textareaRef}
              autoFocus={!compact}
              maxLength={MAX_QUESTION_CHARS}
              placeholder="Ask about TPE 331 services, inspections, on-site visits…"
              aria-label="Your question"
            />
            <PromptInputFooter className="justify-between">
              <span className="pl-2 text-xs text-muted-foreground">
                General information only, not maintenance instructions.
              </span>
              <PromptInputSubmit
                status={status}
                onStop={stop}
                aria-label={busy ? "Stop answer" : "Send question"}
              />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
