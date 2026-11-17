import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { pageHead } from "@/lib/seo";
import { ensureThread } from "@/lib/qa-threads";

export const Route = createFileRoute("/ask/")({
  head: () => pageHead("TPE 331 Service Questions | TPE 331 CONSULTING", "Ask general questions about TPE 331 consulting services, on-site visits and remote consultations. For aircraft-specific advice, send an enquiry.", { path: "/ask" }),
  component: AskIndex,
});

function AskIndex() {
  const navigate = useNavigate();
  useEffect(() => {
    void navigate({ to: "/ask/$threadId", params: { threadId: ensureThread().id }, replace: true });
  }, [navigate]);
  return (
    <div className="grid min-h-[60vh] place-items-center text-sm text-muted-foreground">
      Opening the Q&amp;A helper…
    </div>
  );
}
