import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { pageHead } from "@/lib/seo";
import { ensureThread } from "@/lib/qa-threads";

export const Route = createFileRoute("/ask/")({
  head: () =>
    pageHead(
      "Ask a Question | TPE 331 CONSULTING",
      "Get quick answers about TPE 331 engine consulting, inspections, on-site and remote services, then send an enquiry.",
    ),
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
