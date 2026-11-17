import { createFileRoute, isRedirect, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarDays,
  FileText,
  Inbox,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Star,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { getAdminAccess } from "@/lib/admin.functions";
import { OverviewPanel } from "@/components/admin/OverviewPanel";
import { EnquiriesPanel } from "@/components/admin/EnquiriesPanel";
import { ReviewsPanel } from "@/components/admin/ReviewsPanel";
import { BookingsPanel } from "@/components/admin/BookingsPanel";
import { ServicesPanel } from "@/components/admin/ServicesPanel";
import { ContentPanel } from "@/components/admin/ContentPanel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  ssr: false,
  // Runs in the browser only: the session lives in this device's storage.
  beforeLoad: async () => {
    try {
      const access = await getAdminAccess();
      if (!access.isAdmin) throw redirect({ to: "/admin/login" });
      return { email: access.email };
    } catch (error) {
      if (isRedirect(error)) throw error;
      throw redirect({ to: "/admin/login" });
    }
  },
  head: () => ({
    meta: [
      { title: "Admin dashboard | TPE 331 CONSULTING" },
      { name: "description", content: "Private administration area for TPE 331 CONSULTING." },
      { property: "og:title", content: "Admin dashboard | TPE 331 CONSULTING" },
      { property: "og:description", content: "Private administration area for TPE 331 CONSULTING." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Dashboard,
});

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "consultations", label: "Consultations", icon: CalendarDays },
  { id: "services", label: "Services", icon: ListChecks },
  { id: "content", label: "Content and settings", icon: FileText },
] as const;

type TabId = (typeof TABS)[number]["id"];

function Dashboard() {
  const { email, queryClient } = Route.useRouteContext();
  const [tab, setTab] = useState<TabId>("overview");
  const nav = useNavigate();

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void nav({ to: "/admin/login", replace: true });
  };

  return (
    <div className="min-h-screen bg-muted/30 lg:flex">
      <aside className="border-b border-white/10 bg-navy text-navy-foreground lg:w-64 lg:shrink-0 lg:border-b-0">
        <div className="flex items-center justify-between gap-3 px-4 py-4 lg:block">
          <div>
            <p className="font-display text-lg font-semibold">TPE 331 CONSULTING</p>
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-gold">Administration</p>
          </div>
          <Button size="sm" variant="outline" className="lg:mt-4 lg:w-full" onClick={signOut}>
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </Button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 lg:flex-col lg:px-3 lg:pb-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                tab === t.id
                  ? "bg-white/12 font-semibold text-white"
                  : "text-navy-foreground/75 hover:bg-white/8",
              )}
              aria-current={tab === t.id ? "page" : undefined}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs text-muted-foreground">Signed in as {email}</p>
          {tab === "overview" && <OverviewPanel />}
          {tab === "enquiries" && <EnquiriesPanel />}
          {tab === "reviews" && <ReviewsPanel />}
          {tab === "consultations" && <BookingsPanel />}
          {tab === "services" && <ServicesPanel />}
          {tab === "content" && <ContentPanel />}
        </div>
      </main>
    </div>
  );
}
