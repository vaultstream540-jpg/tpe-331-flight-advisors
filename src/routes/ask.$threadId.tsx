import { createFileRoute } from "@tanstack/react-router";
import { QaWorkspace } from "@/components/qa/QaWorkspace";

export const Route = createFileRoute("/ask/$threadId")({
  head: () => ({
    meta: [
      { title: "Your Questions | TPE 331 CONSULTING" },
      {
        name: "description",
        content: "Your saved questions for the TPE 331 CONSULTING Q&A helper.",
      },
      { property: "og:title", content: "Your Questions | TPE 331 CONSULTING" },
      {
        property: "og:description",
        content: "Your saved questions for the TPE 331 CONSULTING Q&A helper.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  ssr: false,
  component: AskThread,
});

function AskThread() {
  const { threadId } = Route.useParams();
  return <QaWorkspace threadId={threadId} />;
}
