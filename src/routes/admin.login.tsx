import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { getAdminAccess } from "@/lib/admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin sign in | TPE 331 CONSULTING" },
      { name: "description", content: "Authorized administrator sign in." },
      { property: "og:title", content: "Admin sign in | TPE 331 CONSULTING" },
      { property: "og:description", content: "Authorized administrator sign in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const access = useServerFn(getAdminAccess);
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Already signed in: go straight to the dashboard, or explain a missing role.
  useEffect(() => {
    let active = true;
    void (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;
      try {
        const a = await access();
        if (!active) return;
        if (a.isAdmin) void nav({ to: "/admin", replace: true });
        else setNotice("This account is signed in but does not have admin access.");
      } catch {
        if (active) setNotice("This account is signed in but does not have admin access.");
      }
    })();
    return () => {
      active = false;
    };
  }, [access]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setNotice(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setNotice(
        error.message === "Invalid login credentials"
          ? "Email or password is not correct."
          : "Sign in failed. Please try again.",
      );
      return;
    }
    toast.success("Signed in");
    void nav({ to: "/admin", replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <p className="font-display text-2xl font-semibold text-navy-foreground">
            TPE 331 CONSULTING
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-gold">Admin access</p>
        </div>
        <form
          onSubmit={submit}
          className="space-y-4 rounded-lg border border-white/10 bg-background p-6 shadow-elegant"
        >
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {notice && (
            <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {notice}
            </p>
          )}
          <Button type="submit" className="w-full" variant="navy" disabled={busy}>
            <Lock className="h-4 w-4" />
            {busy ? "Signing in…" : "Sign in"}
          </Button>
          <p className="pt-1 text-center text-xs text-muted-foreground">
            First time here?{" "}
            <Link to="/admin/setup" className="underline underline-offset-2">
              Set up the admin account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
